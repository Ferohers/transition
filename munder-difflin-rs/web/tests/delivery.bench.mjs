import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdirSync, mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

// Controlled transport benchmark. Both paths use the installed OpenCode and a local model fixture.
const root = realpathSync(mkdtempSync(join(tmpdir(), 'office-delivery-bench-')));
const home = join(root, 'office');
const project = join(home, 'hive', 'projects', 'benchmark');
const serverBinary = process.env.OFFICE_SERVER_BINARY ?? fileURLToPath(new URL('../../target/debug/md-server', import.meta.url));
const sampleCount = Number(process.env.OFFICE_DELIVERY_SAMPLES ?? 5);
const prompt = 'Reply only with PONG.';
let office;

const model = createServer(async (request, response) => {
  if (request.method !== 'POST' || request.url !== '/v1/chat/completions') {
    response.writeHead(404).end();
    return;
  }
  for await (const _chunk of request) { /* Drain the model request. */ }
  await delay(120);
  response.writeHead(200, { 'Content-Type': 'text/event-stream' });
  for (const [delta, finish_reason] of [[{ role: 'assistant' }, null], [{ content: 'PONG' }, null], [{}, 'stop']]) {
    response.write(`data: ${JSON.stringify({
      id: 'chatcmpl-benchmark', object: 'chat.completion.chunk', created: Math.floor(Date.now() / 1000), model: 'basic',
      choices: [{ index: 0, delta, finish_reason }],
    })}\n\n`);
  }
  response.end('data: [DONE]\n\n');
});

async function listen(server) {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return server.address().port;
}

async function poll(read, ready, timeout = 15_000) {
  const end = Date.now() + timeout;
  let result;
  do {
    result = await read();
    if (ready(result)) return result;
    await delay(100);
  } while (Date.now() < end);
  throw new Error(`Benchmark did not reach the expected state. Last observation ${JSON.stringify(result)}`);
}

try {
  assert.ok(Number.isInteger(sampleCount) && sampleCount > 0);
  assert.ok(existsSync(serverBinary), 'Build md-server before running the benchmark.');
  mkdirSync(project, { recursive: true });
  const modelPort = await listen(model);
  const modelId = 'fixture/basic';
  const config = JSON.stringify({
    model: modelId, small_model: modelId,
    providers: { fixture: {
      name: 'Performance fixture', package: '@opencode/ai/providers/openai-compatible',
      settings: { baseURL: `http://127.0.0.1:${modelPort}/v1`, apiKey: 'fixture' },
      models: { basic: { name: 'Fixture' } },
    } },
  });
  const isolation = Object.fromEntries(['DATA', 'CONFIG', 'CACHE', 'STATE'].map(name => [
    `XDG_${name}_HOME`, join(root, `opencode-${name.toLowerCase()}`),
  ]));
  const env = { ...process.env, ...isolation, OPENCODE_CONFIG_CONTENT: config };
  const standaloneStarted = Date.now();
  const standalone = spawn('opencode', ['run', '--standalone', '--archived', '--model', modelId, prompt], { cwd: project, env });
  let standaloneOutput = '';
  standalone.stdout.on('data', chunk => { standaloneOutput += chunk; });
  standalone.stderr.resume();
  const timeout = setTimeout(() => standalone.kill(), 20_000);
  const [exitCode] = await once(standalone, 'exit');
  clearTimeout(timeout);
  assert.equal(exitCode, 0);
  assert.match(standaloneOutput, /PONG/);
  const standaloneColdMs = Date.now() - standaloneStarted;

  const reservation = createServer();
  const port = await listen(reservation);
  await new Promise(resolve => reservation.close(resolve));
  office = spawn(serverBinary, [], { env: {
    ...env, MD_BIND: '127.0.0.1', MD_PORT: String(port), MD_DATA_DIR: join(root, 'office-data'),
    MD_MOUNTED_HOME: root, MD_OPENCODE_NATIVE_DELIVERY: '1', MD_OPERATOR_PASSWORD: '',
  } });
  office.stdout.resume();
  office.stderr.on('data', chunk => process.stderr.write(chunk));
  const base = `http://127.0.0.1:${port}`;
  await poll(() => fetch(base + '/health').catch(() => null), response => response?.ok);
  const api = async (path, method = 'GET', body) => {
    const response = await fetch(base + path, {
      method, headers: { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(15_000),
    });
    const result = await response.json();
    assert.ok(response.ok, JSON.stringify(result));
    return result;
  };
  await api('/api/v1/config', 'PATCH', { harnessHome: home, onboardingComplete: true, godProvider: 'opencode', godModel: modelId, autoMode: true });
  const terminal = await api('/api/v1/pty/spawn', 'POST', {
    id: 'pty-benchmark', cwd: project, command: 'opencode', args: [], provider: 'opencode',
    hive: { id: 'benchmark', name: 'Benchmark', model: modelId }, env: { ...isolation, OPENCODE_CONFIG_CONTENT: config },
  });
  assert.ok(terminal.ok, terminal.error);

  const officeSamples = [];
  for (let index = 0; index < sampleCount; index += 1) {
    const taskId = `card-bench-${index}`;
    const tag = `DELIVERY_BENCHMARK_${index}_PROMPT`;
    const ticket = { taskId, to: 'benchmark', title: 'Reply PONG', body: `${tag}: ${prompt}` };
    const started = Date.now();
    const accepted = await api('/api/v1/hive/direct-dispatch', 'POST', ticket);
    const retried = await api('/api/v1/hive/direct-dispatch', 'POST', ticket);
    assert.equal(accepted.task.assignmentReceipt, retried.task.assignmentReceipt);
    const timing = await poll(async () => {
      const rows = await api('/api/v1/diagnostics/delivery-timings?agentId=benchmark&limit=25');
      return rows.find(row => row.taskId === taskId);
    }, row => row?.provider?.firstTextAt != null);
    assert.equal(timing.inputBytes, timing.submittedBytes);
    const { submittedAt, providerInboxCreatedAt, admittedAt } = timing;
    const stages = [submittedAt, providerInboxCreatedAt, admittedAt].every(Number.isFinite)
      && submittedAt <= providerInboxCreatedAt && providerInboxCreatedAt <= admittedAt
      ? { submitToProviderInboxMs: providerInboxCreatedAt - submittedAt,
          providerInboxToReceiptMs: admittedAt - providerInboxCreatedAt }
      : {};
    officeSamples.push({
      taskId, tag, readyToAdmissionMs: admittedAt - timing.createdAt,
      ...stages,
      readyToPickupMs: timing.provider.consumedAt - timing.createdAt,
      firstTextMs: timing.provider.firstTextAt - started, promptBytes: timing.submittedBytes,
    });
  }

  const dbPaths = [
    join(isolation.XDG_DATA_HOME, 'opencode', 'opencode.db'),
    join(home, '.runtime', 'opencode', 'data', 'opencode', 'opencode.db'),
  ].filter(existsSync);
  for (const { tag } of officeSamples) {
    let copies = 0;
    for (const path of dbPaths) {
      const db = new DatabaseSync(path, { readOnly: true });
      try {
        copies += db.prepare(`SELECT count(*) AS n FROM session_message WHERE type IN ('user','synthetic')
          AND instr(json_extract(data, '$.text'), ?) > 0`).get(tag).n;
      } finally {
        db.close();
      }
    }
    assert.equal(copies, 1, `One model-visible Office input for ${tag}`);
  }
  console.log(JSON.stringify({ standaloneColdMs, officeSamples }, null, 2));
  await api('/api/v1/pty/kill', 'POST', { id: 'pty-benchmark' });
} finally {
  if (office && office.exitCode === null && office.signalCode === null) {
    const exited = once(office, 'exit');
    office.kill('SIGTERM');
    await Promise.race([exited, delay(5000)]);
  }
  model.closeAllConnections();
  await new Promise(resolve => model.close(resolve));
  rmSync(root, { recursive: true, force: true });
}
