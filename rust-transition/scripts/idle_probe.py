"""Linux idle Office comparison in a network-isolated published image.

Run with the image Python interpreter. No live home, account or endpoint is used.
"""
import argparse
import json
import os
from pathlib import Path
import socket
import subprocess
import tempfile
import time
import urllib.error
import urllib.request


def wait_for(check, seconds):
    start = time.monotonic()
    while time.monotonic() - start < seconds:
        if check():
            return round((time.monotonic() - start) * 1000)
        time.sleep(.05)
    raise TimeoutError(check.__name__)


def write(path, doc):
    staged = path.with_suffix(".tmp")
    staged.write_text(json.dumps(doc))
    staged.replace(path)


def sample(pid):
    root = Path("/proc") / str(pid)
    fields = (root / "stat").read_text().rsplit(")", 1)[1].split()
    io = dict(line.split(": ") for line in (root / "io").read_text().splitlines())
    return {"cpu_ms": round((int(fields[11]) + int(fields[12])) * 1000 / os.sysconf("SC_CLK_TCK")),
            "read_bytes": int(io["rchar"]), "write_bytes": int(io["wchar"]),
            "reads": int(io["syscr"]), "writes": int(io["syscw"])}


def exercise(home, seconds):
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    base = f"http://127.0.0.1:{port}"
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))

    def api(path, body=None):
        request = urllib.request.Request(base + path, data=json.dumps(body).encode() if body else None,
                                         headers={"Origin": base, "Content-Type": "application/json"})
        with opener.open(request, timeout=10) as reply:
            return json.load(reply)

    proc = subprocess.Popen(["/usr/local/bin/md-server"], cwd=home, env={
        "HOME": str(home), "TMPDIR": str(home), "MD_DATA_DIR": str(home / "data"),
        "PATH": "/usr/bin:/bin", "MD_PORT": str(port), "MD_WEB_DIR": "/opt/munder-difflin/web",
        "MD_RESOURCES_DIR": "/opt/munder-difflin/resources"}, stdout=subprocess.DEVNULL)

    def ready():
        if proc.poll() is not None:
            raise RuntimeError("Fixture server exited")
        try:
            return api("/ready")["ok"]
        except urllib.error.URLError:
            return False

    try:
        wait_for(ready, 20)
        floor = home / "floor"
        if not api("/api/v1/floor/switch", {"harnessHome": str(floor)})["ok"]:
            raise RuntimeError("Could not open the disposable floor")
        root = floor / "hive"
        agents = {aid: {"id": aid, "name": aid, "sleeping": True, "isGod": aid == "god",
                        "provider": "opencode", "capabilities": ["design", "review"]}
                  for aid in ["god", "designer", "editor"] + [f"resident-{i}" for i in range(21)]}
        for aid in agents:
            for directory in ["outbox", "spawn-requests"]:
                (root / "agents" / aid / directory).mkdir(parents=True, exist_ok=True)
        write(root / "registry.json", {"agents": agents})
        write(root / "tasks.json", {"tasks": [
            {"id": f"card-{i}", "title": "Fixture", "status": "done", "assignee": "designer",
             "summary": "x" * 280, "approvedAt": 1} for i in range(2000)]})
        fleet = root / "fleet.json"

        def roster_ready():
            return fleet.exists() and len(json.loads(fleet.read_text())["agents"]) == len(agents)

        wait_for(roster_ready, 15)
        metrics = "/api/v1/diagnostics/health-metrics"
        ticks = api(metrics)["poller"]["totalTicks"]
        before = sample(proc.pid)
        changes = 0
        stamp = fleet.stat().st_mtime_ns
        end = time.monotonic() + seconds
        while time.monotonic() < end:
            time.sleep(.1)
            current = fleet.stat().st_mtime_ns
            changes += int(stamp != current)
            stamp = current
        costs = {key: n - before[key] for key, n in sample(proc.pid).items()}
        poller = api(metrics)["poller"]
        if poller["failedTicks"] or poller["totalTicks"] - ticks < seconds:
            raise RuntimeError("Poller did not keep up")
        outbox = root / "agents/god/outbox"
        write(outbox / "probe.json", {"to": "human", "subject": "Idle probe"})
        delivery_ms = wait_for((outbox / ".sent/probe.json").is_file, 3)
        agents["designer"]["onHold"] = True
        write(root / "registry.json", {"agents": agents})

        def hold_visible():
            return any(a["id"] == "designer" and a["onHold"] for a in json.loads(fleet.read_text())["agents"])

        hold_ms = wait_for(hold_visible, 10)
        print(json.dumps({**costs, "seconds": seconds, "fleet_changes": changes,
                          "poll_ticks": poller["totalTicks"] - ticks, "poll_p95_ms": poller["p95TickMs"],
                          "delivery_ms": delivery_ms, "hold_ms": hold_ms}))
    finally:
        proc.kill()
        proc.wait(timeout=10)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--seconds", type=int, default=60)
    args = parser.parse_args()
    if not 12 <= args.seconds <= 600:
        parser.error("Choose 12 to 600 seconds")
    with tempfile.TemporaryDirectory(prefix="office-idle-") as tmp:
        exercise(Path(tmp), args.seconds)
