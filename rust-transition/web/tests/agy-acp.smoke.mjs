import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

// Opt-in live Agy smoke. It uses the installed CLI's cached sign-in and synthetic text only.
const binary = process.env.OFFICE_SERVER_BINARY ??
  fileURLToPath(new URL('../../target/debug/md-server', import.meta.url));
assert.ok(existsSync(binary), 'Build md-server before running the smoke.');
const root = realpathSync(mkdtempSync(join(tmpdir(), 'office-agy-acp-')));
const home = join(root, 'office');
const project = join(home, 'hive/projects/pilot');
const agent = 'agy-acp-pilot';
const coldModel = process.env.OFFICE_AGY_PILOT_MODEL ?? 'gemini-4-hydrogen-low';
const warmModel = process.env.OFFICE_AGY_PILOT_WARM_MODEL ?? 'gemini-4-hydrogen-medium';
let office;

async function until(read, accept, timeoutMs = 25_000) {
  const end = Date.now() + timeoutMs;
  let result;
  do {
    result = await read();
    if (accept(result)) return result;
    await delay(40);
  } while (Date.now() < end);
  throw new Error(`ACP smoke did not reach the expected state: ${JSON.stringify(result)}`);
}

try {
  mkdirSync(project, { recursive: true });
  const portReservation = createServer();
  portReservation.listen(0, '127.0.0.1');
  await once(portReservation, 'listening');
  const port = portReservation.address().port;
  await new Promise(resolve => portReservation.close(resolve));
  const base = `http://127.0.0.1:${port}`;
  const env = {
    ...process.env, MD_PORT: String(port), MD_BIND: '127.0.0.1', MD_DATA_DIR: join(root, 'data'),
    MD_MOUNTED_HOME: root, MD_OPERATOR_PASSWORD: '', MD_AGY_ACP_PILOT_AGENT: agent,
    RUST_LOG: 'warn',
  };
  async function startOffice() {
    office = spawn(binary, [], { env });
    office.stdout.resume();
    office.stderr.on('data', chunk => process.stderr.write(chunk));
    await until(() => fetch(`${base}/health`).catch(() => null), response => response?.ok);
  }
  await startOffice();
  async function api(path, method = 'GET', body, expectedStatus) {
    const response = await fetch(base + path, {
      method, headers: { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(10_000),
    });
    const data = await response.json();
    if (expectedStatus === undefined) assert.ok(response.ok, JSON.stringify(data));
    else assert.equal(response.status, expectedStatus, JSON.stringify(data));
    return data;
  }
  await api('/api/v1/config', 'PATCH', { harnessHome: home, onboardingComplete: true, antigravityEffort: 'high' });
  await api('/api/v1/roster', 'PUT', { agents: [{
    id: agent, name: 'Agy ACP pilot', provider: 'antigravity', cwd: project,
    status: 'idle', sleeping: false, stopped: false, model: coldModel,
  }], archived: [], restorable: [] });
  const selectModel = model => api(`/api/v1/roster/agents/${agent}`, 'PATCH', { model });
  const task = async id => (await api('/api/v1/hive/tasks')).tasks.find(card => card.id === id);
  const queueFor = async receipt => (await api(`/api/v1/queues?agentId=${agent}&includeTerminal=true`)).items
    .filter(item => item.dedupeKey === `inbox:${agent}:${receipt}`);
  const ticket = { taskId: 'card-acp-text', to: agent, transport: 'agy-acp',
    title: 'ACP text probe', body: 'Reply with exactly the word OFFICE-ACP-PONG.' };
  const timingFor = taskId => readFileSync(join(home, 'hive/log.jsonl'), 'utf8').split('\n')
    .filter(Boolean).map(JSON.parse).find(row => row.kind === 'agy-acp-turn' && row.taskId === taskId);
  const deliveryFor = async taskId => (await api(`/api/v1/diagnostics/delivery-timings?agentId=${agent}`))
    .find(row => row.taskId === taskId);
  const finishTicket = async (spec, expected, model) => {
    const start = Date.now();
    const accepted = await api('/api/v1/hive/direct-dispatch', 'POST', spec);
    const retried = await api('/api/v1/hive/direct-dispatch', 'POST', spec);
    assert.equal(retried.task.assignmentReceipt, accepted.task.assignmentReceipt);
    const complete = await until(() => task(spec.taskId), card => ['done', 'blocked'].includes(card?.status));
    assert.equal(complete.status, 'done', JSON.stringify(complete));
    assert.match(complete.summary, expected);
    const receipts = await until(() => queueFor(accepted.task.assignmentReceipt), rows => rows[0]?.state === 'delivered');
    assert.equal(receipts.length, 1);
    assert.equal(receipts[0].metaJson.deliveryProof, 'agy-acp-terminal-result');
    const timing = timingFor(spec.taskId);
    assert.ok(timing);
    const delivery = await deliveryFor(spec.taskId);
    const provider = delivery.provider;
    assert.equal(provider.model, model);
    assert.equal(provider.effort, model.split('-').at(-1));
    assert.equal(provider.warmProcessReused, timing.warmProcessReused);
    assert.ok(delivery.createdAt <= provider.readyAt);
    assert.ok(provider.readyAt <= provider.consumedAt);
    assert.ok(provider.consumedAt <= provider.firstTextAt);
    assert.ok(provider.firstTextAt <= delivery.taskCompletedAt);
    assert.equal(provider.firstTokenAt, undefined);
    console.log(JSON.stringify({
      task: spec.taskId, completionMs: Date.now() - start, deliveryCount: receipts.length,
      warmProcessReused: timing.warmProcessReused, readyMs: timing.startupMs,
      model: provider.model, effort: provider.effort, firstTextMs: provider.firstTextAt - delivery.createdAt,
    }));
    return { sessionId: receipts[0].metaJson.submissionSession, receipt: accepted.task.assignmentReceipt, timing };
  };
  const cold = await finishTicket(ticket, /OFFICE-ACP-PONG/, coldModel);
  assert.equal(cold.timing.warmProcessReused, false);
  await selectModel(warmModel);
  const warm = await finishTicket({ ...ticket, taskId: 'card-acp-warm',
    body: 'Reply with exactly the word OFFICE-ACP-WARM.' }, /OFFICE-ACP-WARM/, warmModel);
  assert.equal(warm.timing.warmProcessReused, true);
  assert.notEqual(cold.sessionId, warm.sessionId);

  const approvedFile = "docs/pilot's notes.txt";
  const marker = 'OFFICE-ACP-APPROVED-57921';
  mkdirSync(join(project, 'docs'));
  writeFileSync(join(project, approvedFile), `Marker: ${marker}\n`);
  const nativeFiles = { projectFiles: [approvedFile], projectFileAccess: 'native-read' };
  const cancel = { ...ticket, taskId: 'card-acp-cancel', title: 'ACP cancellation probe',
    ...nativeFiles, body: 'Read the approved file, then respond with a numbered list of 200 synthetic words.' };
  const pending = await api('/api/v1/hive/direct-dispatch', 'POST', cancel);
  await until(() => queueFor(pending.task.assignmentReceipt), rows => rows[0]?.metaJson?.submittedAt);
  await api('/api/v1/hive/task-control', 'POST', { taskId: cancel.taskId, action: 'stop' });
  const held = await until(() => task(cancel.taskId), card => card?.stoppedAt != null && !card?.stopPending);
  assert.equal(held.status, 'blocked');
  const stoppedRows = await queueFor(pending.task.assignmentReceipt);
  assert.equal(stoppedRows.length, 1);
  const [stoppedRow] = stoppedRows;
  assert.ok(['failed', 'uncertain', 'delivered'].includes(stoppedRow.state));
  assert.equal(stoppedRow.metaJson?.deliveryProof === 'agy-acp-terminal-result', stoppedRow.state === 'delivered');
  assert.ok(!(await api('/api/v1/pty/list')).some(pty => pty.id === `pty-${agent}`));
  console.log(JSON.stringify({ task: cancel.taskId, stopped: true, terminalOpened: false, delivery: stoppedRow.state }));
  const afterStop = await finishTicket({ ...ticket, taskId: 'card-acp-after-stop',
    body: 'Reply with exactly the word OFFICE-ACP-RECOVERED.' }, /OFFICE-ACP-RECOVERED/, warmModel);
  assert.equal(afterStop.timing.warmProcessReused, false);

  const embedded = { ...ticket, taskId: 'card-acp-embedded', title: 'ACP embedded context probe',
    projectFiles: [approvedFile], body: 'Reply with only the marker from the attached file.' };
  const embeddedResult = await finishTicket(embedded, new RegExp(marker), warmModel);
  assert.equal(embeddedResult.timing.nativeReadCompleted, false);
  const native = { ...ticket, taskId: 'card-acp-project', title: 'ACP native project read probe',
    ...nativeFiles, body: 'Use read_file on the exact approved snapshot path and reply with only the marker you read.' };
  const pauseDelivery = on => api('/api/v1/control/auto-delivery', 'POST', { agentId: agent, on });
  await pauseDelivery(true);
  const preRestart = await api('/api/v1/hive/direct-dispatch', 'POST', native);
  await until(() => queueFor(preRestart.task.assignmentReceipt), rows => rows[0]?.state === 'queued');
  const orphan = join(root, 'data', `.md-agy-acp-ticket-${randomUUID()}`);
  mkdirSync(join(orphan, 'project-files'), { recursive: true });
  writeFileSync(join(orphan, 'project-files', 'orphan.txt'), 'Interrupted synthetic snapshot');
  const exited = once(office, 'exit');
  office.kill('SIGTERM');
  assert.ok(await Promise.race([exited, delay(5000, null)]), 'Isolated Office did not stop');
  await startOffice();
  assert.equal(existsSync(orphan), false);
  assert.equal((await deliveryFor(native.taskId)).submittedAt, null);
  await pauseDelivery(false);
  const withFile = await finishTicket(native, new RegExp(marker), warmModel);
  assert.equal(withFile.receipt, preRestart.task.assignmentReceipt);
  const preserved = await queueFor(pending.task.assignmentReceipt);
  assert.equal(preserved.length, 1);
  assert.equal(preserved[0].id, stoppedRow.id);
  assert.equal(preserved[0].state, stoppedRow.state);
  assert.equal((await task(cancel.taskId)).status, 'blocked');
  assert.equal(withFile.timing.nativeReadCompleted, true);
  assert.equal(withFile.timing.toolRequested, false);
  assert.equal(readFileSync(join(project, approvedFile), 'utf8'), `Marker: ${marker}\n`);
  await api('/api/v1/hive/direct-dispatch', 'POST', { ...native, projectFileAccess: 'embedded' }, 409);
  await api('/api/v1/hive/direct-dispatch', 'POST', { ...native, taskId: 'card-acp-no-files', projectFiles: [] }, 400);
  await api('/api/v1/hive/direct-dispatch', 'POST', { ...native, taskId: 'card-acp-outside', projectFiles: ['../outside.txt'] }, 400);
  await api(`/api/v1/hive/tasks/${native.taskId}`, 'PATCH', { projectFileAccess: 'embedded' }, 400);

  await pauseDelivery(true);
  const changed = { ...native, taskId: 'card-acp-changed-file' };
  const queued = await api('/api/v1/hive/direct-dispatch', 'POST', changed);
  await until(() => queueFor(queued.task.assignmentReceipt), rows => rows[0]?.state === 'queued');
  writeFileSync(join(project, approvedFile), 'A different marker.\n');
  await pauseDelivery(false);
  const changedCard = await until(() => task(changed.taskId), card => card?.status === 'blocked');
  assert.match(changedCard.lastError, /approved project files or assigned project changed/);
  assert.equal((await deliveryFor(changed.taskId)).submittedAt, null);
  console.log(JSON.stringify({ task: changed.taskId, changedFileBlockedBeforeSubmission: true }));

  await selectModel('office-smoke-unavailable-model');
  const unavailable = { ...ticket, taskId: 'card-acp-invalid-model' };
  await api('/api/v1/hive/direct-dispatch', 'POST', unavailable);
  const blocked = await until(() => task(unavailable.taskId), card => card?.status === 'blocked');
  assert.match(blocked.lastError, /could not confirm the resident's selected model/);
  const rejected = await deliveryFor(unavailable.taskId);
  assert.equal(rejected.submittedAt, null);
  assert.equal(rejected.provider, null);
  console.log(JSON.stringify({ task: unavailable.taskId, blockedBeforeSubmission: true }));
} finally {
  if (office && office.exitCode === null && office.signalCode === null) {
    const exited = once(office, 'exit');
    office.kill('SIGTERM');
    await Promise.race([exited, delay(5000)]);
  }
  rmSync(root, { recursive: true, force: true });
}
