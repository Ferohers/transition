#!/usr/bin/env python3
"""Authorize a configured OpenCode v1 MCP server from the operator's Mac."""

import argparse
from hmac import compare_digest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import re
import shlex
import subprocess
import sys
from threading import Thread
from urllib.parse import parse_qs, urlsplit


LOOPBACK = "127.0.0.1:19876"
CALLBACK = "/mcp/oauth/callback"
REDIRECT_URI = f"http://{LOOPBACK}{CALLBACK}"
SSH = ["ssh", "-T", "-o", "BatchMode=yes", "-o", "ConnectTimeout=8",
       "-o", "ServerAliveInterval=15", "-o", "ServerAliveCountMax=2", "tr.iz.ci"]
DOCKER = ["docker", "exec", "-i", "-w", "/home/office/workspace", "remote-ai-app-1"]
ANSI = re.compile(r"\x1b\[[0-?]*[ -/]*[@-~]")
URL = re.compile(r"https://[^\s<>\"']+")


def remote(*command):
    return [*SSH, shlex.join([*DOCKER, *command])]


class Callback(BaseHTTPRequestHandler):
    def log_message(self, *_):
        # Browser URLs contain OAuth authorization codes.
        pass

    def do_GET(self):
        if (self.headers.get("Host") != LOOPBACK or len(self.path) > 8192
                or not self.path.startswith(CALLBACK + "?")
                or any(ch in self.path for ch in ('"', "\\", "\n", "\r"))):
            self.send_error(404)
            return
        query = parse_qs(urlsplit(self.path).query)
        state = query.get("state", [])
        if (self.server.state is None or len(state) != 1
                or not compare_digest(state[0].encode(), self.server.state)
                or not (query.get("code") or query.get("error"))):
            self.send_error(400, "Callback does not match the active sign-in")
            return

        try:
            reply = subprocess.run(
                remote("curl", "--disable", "--noproxy", "*", "--silent", "--max-time", "12",
                       "--write-out", "\n%{http_code}", "--config", "-"),
                input=f'url = "http://{LOOPBACK}{self.path}"\n'.encode(),
                capture_output=True, timeout=20, check=True,
            )
            body, status = reply.stdout.rsplit(b"\n", 1)
            status = int(status)
            if not 200 <= status <= 599:
                raise ValueError("Unexpected callback status")
        except (OSError, subprocess.SubprocessError, ValueError):
            self.send_error(502, "Could not deliver the callback to remote OpenCode")
            return

        self.send_response(status)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Referrer-Policy", "no-referrer")
        self.end_headers()
        self.wfile.write(body)


def authorize(server, name):
    # A previous sign-in can still own the fixed v1 port and swallow a new callback.
    check_port = 'if grep -q "0100007F:4DA4 .* 0A " /proc/net/tcp; then exit 75; fi; exec "$@"'
    command = remote("sh", "-c", check_port, "sh", "timeout", "330", "env",
                     "NO_COLOR=1", "TERM=dumb", "BROWSER=/bin/false", "opencode", "mcp", "auth", name)
    with subprocess.Popen(command, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                          stderr=subprocess.STDOUT, text=True, errors="replace") as process:
        try:
            for line in process.stdout:
                for match in URL.finditer(ANSI.sub("", line)):
                    url = match[0]
                    query = parse_qs(urlsplit(url).query)
                    states = query.get("state", [])
                    if len(states) == 1 and query.get("redirect_uri") == [REDIRECT_URI]:
                        server.state = states[0].encode()
                        print(f"Open this link in a browser on this Mac within five minutes:\n{url}", flush=True)
            return process.wait()
        finally:
            if process.poll() is None:
                process.terminate()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mcp", help="Configured MCP server name, for example canva")
    name = parser.parse_args().mcp
    if not re.fullmatch(r"[A-Za-z0-9_][A-Za-z0-9_.-]*", name):
        parser.error("Provide the configured MCP name")

    try:
        server = ThreadingHTTPServer(("127.0.0.1", 19876), Callback)
    except OSError as error:
        parser.exit(1, f"Cannot listen on {LOOPBACK}: {error.strerror}\n")
    with server:
        server.state = None
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            result = authorize(server, name)
        finally:
            server.shutdown()

    if result == 75:
        parser.exit(1, "A remote OpenCode sign-in already uses port 19876. Finish it or let it expire, then run this command again.\n")
    status = subprocess.run(remote("timeout", "20", "opencode", "mcp", "list"),
                            stdin=subprocess.DEVNULL, capture_output=True, text=True, errors="replace")
    if status.returncode == 0 and re.search(rf"\b{re.escape(name)}\s+connected\s*$",
                                            ANSI.sub("", status.stdout), re.MULTILINE):
        print(f"{name} connected on remote OpenCode. Callback relay closed.")
        return 0
    if server.state is None:
        parser.exit(1, "OpenCode issued no approval link. Check SSH access, the MCP name, and that it uses the default v1 callback.\n")
    parser.exit(1, "OpenCode did not confirm the connection. Run this command again for a fresh approval link.\n")


if __name__ == "__main__":
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        sys.exit("Cancelled. Callback relay closed.")
