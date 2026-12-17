"""Offline Office reliability drill. Run from rust-transition after building md-server.

python3 scripts/coordination_soak.py --cycles 1
python3 scripts/coordination_soak.py --hours 24 > coordination.jsonl

The drill stops on the first failed invariant. RSS samples refer to each sandbox
process. The duration includes deliberate outages and idle periods.
"""
import argparse
import concurrent.futures
import json
from pathlib import Path
import socket
import subprocess
import tempfile
import time
import urllib.error
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
SUITES = [
    (["--lib"], ["coordination_tests::", "recovery::tests::launch_retry_budget","never_replay_ambiguous", "retry_and_restart_keep_one_handoff",
                 "managed_temp_result_releases", "handle_agent_pty_exit_writes_crash_log"]),
    (["--test", "server_integration"], ["tier3_multi_step_dag_mcp_humanqa_quota_recovery_e2e",
                                         "headless_standalone_boot_outbox_wake_large_prompt_cadence",
                                         "restart_recovery_requires_explicit_retry_and_delivers_once"]),
]


def check_suites():
    for target, names in SUITES:
        run = subprocess.run(["cargo", "test", "--locked", "-p", "md-server", *target, "--",
                              "--test-threads=2", "--nocapture", *names],
                             cwd=ROOT, capture_output=True, text=True, timeout=600)
        if run.returncode or not all(any(name in line and line.endswith(" ... ok")
                                         for line in run.stdout.splitlines()) for name in names):
            raise RuntimeError((run.stderr + run.stdout)[-3000:])
        for line in run.stdout.splitlines():
            if line.startswith("fixture tasks=") or line.startswith("test result:"):
                print(json.dumps({"suite": target[-1], "result": line}), flush=True)


def rss_kib(pid):
    # The slim Linux image has procfs but does not require procps.
    status = Path(f"/proc/{pid}/status")
    if status.is_file():
        for line in status.read_bytes().splitlines():
            if line.startswith(b"VmRSS:"):
                return int(line.split()[1])
        raise RuntimeError("Missing process memory sample")
    return int(subprocess.check_output(["ps", "-o", "rss=", "-p", str(pid)]))


def exercise(binary, home, iterations, pause, deadline):
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    base = f"http://127.0.0.1:{port}"
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))

    def request(path, body=None):
        data = None if body is None else json.dumps(body).encode()
        req = urllib.request.Request(base + path, data=data, headers={
            "Content-Type": "application/json", "Origin": base, "x-md-webhook-secret": "fixture-only"})
        with opener.open(req, timeout=10) as response:
            return json.load(response)

    def start():
        proc = subprocess.Popen([binary], cwd=home, env={
            "HOME": str(home), "TMPDIR": str(home), "MD_DATA_DIR": str(home / "data"),
            "PATH": "/usr/bin:/bin", "MD_PORT": str(port),
            **({"MD_WEB_DIR": "/opt/munder-difflin/web", "MD_RESOURCES_DIR": "/opt/munder-difflin/resources"}
               if binary == Path("/usr/local/bin/md-server") else {})}, stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL)
        try:
            for _ in range(150):
                if proc.poll() is not None:
                    raise RuntimeError("Fixture server exited")
                try:
                    if request("/ready")["ok"] and proc.poll() is None:
                        return proc
                except urllib.error.HTTPError as error:
                    if error.code != 503:
                        raise
                except OSError:
                    pass
                time.sleep(0.1)
            raise TimeoutError("Fixture startup")
        except BaseException:
            proc.kill()
            proc.wait()
            raise

    proc = start()
    try:
        if not request("/api/v1/floor/switch", {"harnessHome": str(home / "floor")})["ok"]:
            raise RuntimeError("Fixture workspace unavailable")
        for agent in ("god", "designer", "editor"):
            request("/api/v1/webhooks/endpoints", {"name": agent, "id": agent,
                    "mode": "awaiting-approval", "secret": "fixture-only", "responder": agent})
        samples = []
        expected = []
        for index in range(iterations):
            def approve(agent):
                entry = request("/webhooks/" + agent, {"message": f"Fixture {index}"})["entryId"]
                path = "/api/v1/triggers/history/" + entry + "/decide"
                return agent, entry, path

            jobs = [approve(a) for a in ("god", "designer", "editor")]
            with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
                if not all(pool.map(lambda job: request(job[2], {"decision": "approved"})["ok"], jobs * 2)):
                    raise RuntimeError("Approval failed")
            expected.extend(jobs)
            samples.append(rss_kib(proc.pid))
            recovery = None
            if index == iterations - 1 or (pause and time.monotonic() >= deadline):
                started = time.monotonic()
                proc.kill()
                proc.wait(timeout=10)
                proc = start()
                recovery = round((time.monotonic() - started) * 1000)
            counts = []
            for agent, _, _ in jobs:
                mail = request("/api/v1/hive/inbox/" + agent)
                queue = request("/api/v1/queues?agentId=" + agent)["items"]
                for owner, entry, _ in expected:
                    if owner == agent:
                        counts.extend([sum(m["id"] == "wh-" + entry for m in mail),
                                       sum(item.get("dedupeKey") == f"inbox:{agent}:wh-{entry}" for item in queue)])
            result = {"at": time.time(), "cycle": index + 1, "handoffs": len(jobs), "lost": counts.count(0),
                      "duplicates": sum(max(n - 1, 0) for n in counts), "restart_ms": recovery,
                      "rss_kib": samples[-1], "peak_rss_kib": max(samples)}
            print(json.dumps(result), flush=True)
            if result["lost"] or result["duplicates"]:
                raise RuntimeError(f"Incorrect inbox or queue counts {counts}")
            if recovery is not None:
                return index + 1
            time.sleep(min(pause, max(0, deadline - time.monotonic())))
    finally:
        proc.kill()
        proc.wait(timeout=10)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    target = parser.add_mutually_exclusive_group()
    target.add_argument("--release", action="store_true", help="Exercise the release binary")
    target.add_argument("--image", action="store_true", help="Run the process drill in a published image without Cargo")
    parser.add_argument("--process-only", action="store_true",
                        help="Skip the Rust preflight after a successful workspace test run")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--cycles", type=int)
    mode.add_argument("--hours", type=float)
    args = parser.parse_args()
    if not ((args.hours and 0 < args.hours <= 72) or (args.cycles and args.cycles > 0)):
        parser.error("Choose a positive cycle count or up to 72 hours")
    deadline = time.monotonic() + (args.hours or 0) * 3600
    remaining = args.cycles
    total = 0
    restarts = 0
    print(json.dumps({"started": time.time(), "hours": args.hours, "image": args.image}), flush=True)
    if not args.image and not args.process_only:
        check_suites()
    while True:
        batch = min(30, remaining) if remaining else 30
        with tempfile.TemporaryDirectory(prefix="office-drill-") as tmp:
            binary = ROOT / "target" / ("release" if args.release else "debug") / "md-server"
            if args.image:
                binary = Path("/usr/local/bin/md-server")
            total += exercise(binary, Path(tmp), batch, 30 if args.hours else 0, deadline)
            restarts += 1
        if remaining:
            remaining -= batch
            if not remaining:
                break
        elif time.monotonic() >= deadline:
            break
    print(json.dumps({"finished": time.time(), "cycles": total, "handoffs": total * 3,
                      "restarts": restarts, "duplicates": 0, "lost": 0}), flush=True)


if __name__ == "__main__":
    main()
