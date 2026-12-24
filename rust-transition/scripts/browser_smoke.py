"""Run the source browser suite against a disposable loopback Office."""
import argparse
import os
from pathlib import Path
import socket
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parent.parent


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--floor", choices=("memory", "nameplates"), help="Run just this floor fixture")
    floor = parser.parse_args().floor
    fixture = f"floor-{floor}.bench.mjs" if floor else "office.smoke.mjs"
    with tempfile.TemporaryDirectory(prefix="office-smoke-") as scratch:
        home = Path(scratch)
        workspace = home / "workspace"
        workspace.mkdir()
        # Provider discovery also searches outside PATH. Shadow the two
        # Office engines before the browser requests catalogs or quota.
        for engine in ("agy", "opencode"):
            (home / engine).symlink_to("/usr/bin/false")
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0))
            port = str(sock.getsockname()[1])
        base = f"http://127.0.0.1:{port}"
        server = subprocess.Popen(
            [ROOT / "target/debug/md-server"], cwd=ROOT,
            env={"HOME": scratch, "TMPDIR": scratch, "MD_DATA_DIR": str(home / "data"),
                 "MD_PORT": port, "MD_BIND_ADDR": "127.0.0.1",
                 "PATH": os.pathsep.join((scratch, os.environ["PATH"]))},
        )
        try:
            subprocess.run(["curl", "--retry", "15", "--retry-delay", "1", "--retry-connrefused",
                            "-fsS", base + "/ready"], check=True)
            if server.poll() is not None:
                raise RuntimeError("The disposable Office exited before the browser checks")
            subprocess.run(["node", f"web/tests/{fixture}"], cwd=ROOT, check=True,
                           env=dict(os.environ, OFFICE_SMOKE_URL=base, OFFICE_SMOKE_SUITE="full",
                                    OFFICE_SMOKE_WORKSPACE=str(workspace)))
        finally:
            server.terminate()
            try:
                server.wait(timeout=10)
            except subprocess.TimeoutExpired:
                server.kill()
                server.wait()


if __name__ == "__main__":
    main()
