"""Run the source browser suite against a disposable loopback Office."""
import argparse
import os
from pathlib import Path
import shutil
import socket
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parent.parent


def repeated_speech_web(home):
    # Change one input in a disposable copy. Keep normal timing, drawing,
    # task text and cleanup, and never change the shipped assets.
    web = home / "web"
    web.mkdir()
    for directory in ("assets", "src"):
        shutil.copytree(ROOT / "web" / directory, web / directory)
    for name in ("cth-web.js", "index.html", "ide.html"):
        shutil.copyfile(ROOT / "web" / name, web / name)
    render = web / "src/office-render.js"
    source = render.read_text()
    marker = "export function fitBubbleText(label, text, speech) {"
    if source.count(marker) != 1:
        raise RuntimeError("Check the Office speech fixture against the current renderer")
    render.write_text(source.replace(marker, marker + """
  if (speech) {
    text = "Coffee break.";
    window.__floorRepeated = (window.__floorRepeated ?? 0) + 1;
  }"""))
    return web


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--floor", choices=("memory", "nameplates", "growth", "leaks", "engine", "terminals", "animations"), help="Run just this floor fixture")
    parser.add_argument("--variant", choices=("home", "repeat-speech", "no-timings", "js-sampling"))
    parser.add_argument("--output", type=Path, help="New directory for a 90-minute growth run")
    args = parser.parse_args()
    floor = args.floor
    fixture_args = []
    if floor == "growth":
        if not args.output:
            parser.error("--floor growth requires --output")
        args.output.mkdir(parents=True, exist_ok=False)
        fixture_args = [args.variant or "home", str(args.output.resolve())]
        floor = "memory"
    elif args.variant or args.output:
        parser.error("--variant and --output require --floor growth")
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
        web = repeated_speech_web(home) if args.variant == "repeat-speech" else ROOT / "web"
        server = subprocess.Popen(
            [ROOT / "target/debug/md-server"], cwd=ROOT,
            env={"HOME": scratch, "TMPDIR": scratch, "MD_DATA_DIR": str(home / "data"),
                 "MD_WEB_DIR": str(web), "MD_PORT": port, "MD_BIND_ADDR": "127.0.0.1",
                 "PATH": os.pathsep.join((scratch, os.environ["PATH"]))},
        )
        try:
            subprocess.run(["curl", "--retry", "15", "--retry-delay", "1", "--retry-connrefused",
                            "-fsS", base + "/ready"], check=True)
            if server.poll() is not None:
                raise RuntimeError("The disposable Office exited before the browser checks")
            subprocess.run(["node", f"web/tests/{fixture}", *fixture_args], cwd=ROOT, check=True,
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
