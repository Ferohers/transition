import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, readdir, rm } from "node:fs/promises";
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
async function checkBundledMcp(command, expectedTool) {
  const child = spawn(command, [], { cwd: home, env, stdio: ["pipe", "pipe", "inherit"] });
  const closed = once(child, "close");
  const lines = createInterface({ input: child.stdout });
  const messages = lines[Symbol.asyncIterator]();
  const timer = setTimeout(() => child.kill(), 8_000);
  const send = (method, id, params) => child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method, id, params }) + "\n");
  const receive = async id => {
    for (;;) {
      const { done, value } = await messages.next();
      assert.ok(!done, `${command} ended before MCP response ${id}`);
      const message = JSON.parse(value);
      if (message.id === id) {
        assert.ok(!message.error, JSON.stringify(message.error));
        return message.result;
      }
    }
  };
  try {
    send("initialize", 1, { protocolVersion: "2025-11-25", capabilities: {},
      clientInfo: { name: "office-provider-smoke", version: "1" } });
    assert.ok((await receive(1)).capabilities.tools);
    send("notifications/initialized");
    send("tools/list", 2);
    assert.ok((await receive(2)).tools.some(tool => tool.name === expectedTool), `${command} must expose ${expectedTool}`);
    if (expectedTool === "get_current_time") {
      send("tools/call", 3, { name: expectedTool, arguments: { timezone: "UTC" } });
      const time = await receive(3);
      assert.equal(time.isError ?? false, false);
      assert.match(JSON.stringify(time.content), /UTC/);
    }
  } finally {
    clearTimeout(timer);
    lines.close();
    child.kill();
    await closed;
  }
}

const cwd = home;
const sessionId = "ses_office_image_smoke";
try {
  if (process.env.MD_BUNDLED_MCP_DIR) {
    const expected = new Map([
      ["mcp-server-time", "get_current_time"],
      ["mcp-server-fetch", "fetch"],
      ["server-sequential-thinking", "sequentialthinking"],
      ["context7-mcp", "resolve-library-id"],
    ]);
    const files = await readdir(process.env.MD_BUNDLED_MCP_DIR, { recursive: true, withFileTypes: true });
    for (const entry of files.filter(file => file.isSymbolicLink())) {
      const packageName = entry.name.slice(0, entry.name.lastIndexOf("@"));
      const tool = expected.get(packageName);
      if (!tool) continue;
      await checkBundledMcp(join(entry.parentPath, entry.name), tool);
      expected.delete(packageName);
    }
    assert.equal(expected.size, 0, "Missing packaged MCP tools: " + [...expected.keys()].join(", "));
    console.log("Packaged MCP catalogs and UTC time lookup passed");
  }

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
