import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";

const home = await mkdtemp(join(tmpdir(), "office-provider-smoke-"));
const env = {
  PATH: process.env.PATH,
  HOME: home,
  XDG_CONFIG_HOME: join(home, "config"),
  XDG_DATA_HOME: join(home, "data"),
  XDG_STATE_HOME: join(home, "state"),
  XDG_CACHE_HOME: join(home, "cache"),
  OPENCODE_SERVER_PASSWORD: "office-provider-smoke",
};
const cwd = home;
const sessionId = "ses_office_image_smoke";
try {
  const server = spawn("opencode", ["serve", "--hostname", "127.0.0.1", "--port", "0"], {
    cwd, env, stdio: ["ignore", "pipe", "inherit"],
  });
  const closed = once(server, "close");
  const lines = createInterface({ input: server.stdout });
  const startupTimeout = setTimeout(() => server.kill(), 15_000);
  try {
    let origin;
    for await (const line of lines) {
      origin = line.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
      if (origin) break;
    }
    clearTimeout(startupTimeout);
    assert.ok(origin, "OpenCode did not start its local server");
    const headers = {
      authorization: "Basic " + Buffer.from(`opencode:${env.OPENCODE_SERVER_PASSWORD}`).toString("base64"),
      "content-type": "application/json",
    };
    const create = await fetch(origin + "/api/session", {
      method: "POST", headers, body: JSON.stringify({ id: sessionId }),
      signal: AbortSignal.timeout(10_000),
    });
    assert.equal(create.status, 200);
    assert.equal((await create.json()).data.id, sessionId);
    const load = await fetch(origin + "/api/session/" + sessionId, {
      headers, signal: AbortSignal.timeout(10_000),
    });
    assert.equal(load.status, 200);
    assert.equal((await load.json()).data.id, sessionId);
    console.log("OpenCode native session create and reload passed");
  } finally {
    clearTimeout(startupTimeout);
    lines.close();
    server.kill();
    await closed;
  }

  const acp = spawnSync("agy", ["acp"], {
    cwd, env, timeout: 15_000, encoding: "utf8",
    input: JSON.stringify({
      jsonrpc: "2.0", id: 1, method: "initialize",
      params: {
        protocolVersion: 1, clientCapabilities: {},
        clientInfo: { name: "office-provider-smoke", version: "1" },
      },
    }) + "\n",
  });
  assert.ifError(acp.error);
  assert.equal(acp.status, 0, acp.stderr);
  const response = acp.stdout.trim().split("\n").map(line => JSON.parse(line))
    .find(message => message.id === 1);
  assert.equal(response?.result?.protocolVersion, 1);
  assert.equal(response.result.agentCapabilities.loadSession, true);
  console.log("Antigravity ACP initialization passed");
} finally {
  await rm(home, { recursive: true });
}
