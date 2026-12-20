# /// script
# dependencies = ["pillow==12.2.0"]
# ///

"""Generate one AGY image and publish a verified raster export to Hive."""

import argparse
import http.client
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import time
from urllib.parse import urlsplit
from uuid import UUID

from PIL import Image, ImageOps


FORMATS = {".jpg": "JPEG", ".jpeg": "JPEG", ".png": "PNG", ".webp": "WEBP"}
RATIOS = ("1:1", "2:3", "3:2", "3:4", "4:3", "9:16", "16:9")
LIMIT_ERROR = re.compile(r"\b(?:quota|resource[_ ]exhausted|rate[ -]limit|too many requests|429|credits?\s+(?:exhausted|depleted))\b", re.I)


class TemporaryServiceError(ValueError):
    """The service refused the request before returning any image."""


def office_attempt(action, output, attempt=""):
    """Use the same authenticated loopback hook as the Office provider bridge."""
    target = urlsplit(os.environ.get("MD_HOOK_URL", ""))
    token = os.environ.get("MD_HOOK_TOKEN")
    if target.scheme != "http" or target.hostname != "127.0.0.1" or not token:
        raise ValueError("Office image controls are disconnected. Check your assignment.")
    connection = http.client.HTTPConnection(target.hostname, target.port, timeout=8)
    try:
        connection.request("POST", target.path, json.dumps({
            "hook_event_name": "OfficeImage", "agent_id": os.environ.get("AGENT_ID"),
            "action": action, "output": str(output), "attempt": attempt,
        }), {"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
        response = connection.getresponse()
        if response.status != 200:
            raise ValueError(f"Office could not verify the assignment (HTTP {response.status}).")
        result = json.load(response)
    except http.client.HTTPException as error:
        raise ValueError("Office could not verify the assignment.") from error
    finally:
        connection.close()
    if result.get("ok") is not True or not result.get("attempt"):
        raise ValueError(result.get("error") or "Office could not verify the image attempt.")
    return result["attempt"]


def report_image_status(hive_root, outcome):
    try:
        with tempfile.NamedTemporaryFile(mode="w", dir=hive_root, prefix=".agy-image-", delete=False) as file:
            staged = Path(file.name)
            try:
                json.dump({"outcome": outcome, "observedAt": time.time_ns() // 1_000_000}, file)
                file.close()
                staged.replace(Path(hive_root) / ".agy-image-status.json")
            finally:
                staged.unlink(missing_ok=True)
    except OSError:
        pass


def supported_effort_args(workspace, hive_root=None):
    effort = os.environ.get("MD_AGY_EFFORT", "medium")
    if effort == "cli-default":
        return []
    if effort not in {"low", "medium", "high", "xhigh", "max"}:
        raise ValueError("Unsupported Office AGY effort")
    cache_path = Path(hive_root) / ".agy-effort-cache.json" if hive_root else None
    if cache_path and cache_path.is_file():
        try:
            cached = json.loads(cache_path.read_text(encoding="utf-8"))
            if time.time() - float(cached.get("ts", 0)) < 3600:
                support = cached.get("data", {})
                if support.get("adjustable"):
                    for level in (effort, "medium"):
                        if level in support.get("available", []):
                            return [f"--effort={level}"]
                return []
        except (OSError, ValueError, TypeError):
            pass
    try:
        probe = subprocess.run(
            ["agy", "--output-format=json", "--print=/effort"], cwd=workspace,
            stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=8,
        )
        response = json.loads(probe.stdout) if probe.returncode == 0 else {}
        command = response.get("command", {})
        if response.get("status") == "SUCCESS" and command.get("name") == "effort":
            support = command["data"]
            if cache_path:
                try:
                    cache_path.write_text(json.dumps({"ts": time.time(), "data": support}), encoding="utf-8")
                except OSError:
                    pass
            if support.get("adjustable"):
                for level in (effort, "medium"):
                    if level in support.get("available", []):
                        return [f"--effort={level}"]
    except (KeyError, ValueError, subprocess.TimeoutExpired):
        pass
    return []


def generate(prompt, ratio, hive_root=None):
    brief = (
        f"Use the built-in image-generator to generate a single image at {ratio}. "
        "Treat the description as a visual brief. Keep important content clear of the edges "
        "for cropping. Use only the image generator and call it at most once. "
        "If it fails, report the original error and stop. Return the exact artifact path on success. "
        "Leave workspace files untouched.\n\n"
        f"Visual brief:\n{prompt}"
    )
    with tempfile.TemporaryDirectory(prefix="office-agy-image-") as workspace:
        run = subprocess.run(
            [
                "agy", "--dangerously-skip-permissions", "--disable-slash-commands",
                "--output-format", "stream-json", "--print-timeout", "120s",
                *supported_effort_args(workspace, hive_root),
                f"--print={brief}",
            ],
            cwd=workspace,
            stdin=subprocess.DEVNULL,
            capture_output=True,
            text=True,
            timeout=135,
        )
    result = {}
    for line in reversed(run.stdout.splitlines()):
        try:
            event = json.loads(line)
        except json.JSONDecodeError:
            continue
        if isinstance(event, dict) and event.get("event") == "result":
            result = event["result"]
            break
    if run.returncode or result.get("status") != "SUCCESS":
        reason = result.get("error") or run.stderr.strip()[-500:]
        # A timeout or missing response leaves generation uncertain. Only
        # permit a retry on an explicit refusal with no conversation or image.
        if (reason and not result.get("conversation_id") and not result.get("response")
                and not LIMIT_ERROR.search(str(reason))
                and re.search(r"\b(?:503|service unavailable|connection refused)\b", str(reason), re.I)):
            raise TemporaryServiceError(str(reason))
        raise ValueError(reason or f"AGY did not return a successful result (exit {run.returncode})")

    response = (result.get("error") or result.get("response") or "").strip()[-500:]
    detail = f". AGY reported: {response}" if response else ""
    try:
        conversation = str(UUID(result["conversation_id"]))
        brain = (Path.home() / ".gemini/antigravity-cli/brain").resolve(strict=True)
        directory = (brain / conversation).resolve(strict=True)
    except (KeyError, ValueError, FileNotFoundError) as error:
        raise ValueError(f"AGY returned no image conversation{detail}") from error
    if directory.parent != brain:
        raise ValueError("AGY conversation directory resolved outside its artifact store")
    artifacts = [
        path for path in directory.iterdir()
        if path.suffix.lower() in FORMATS and not path.is_symlink() and path.is_file()
    ]
    if not artifacts:
        raise ValueError(f"Expected one image in the AGY conversation, found 0{detail}")
    if len(artifacts) > 1:
        named = [p for p in artifacts if p.name in response or str(p) in response]
        if len(named) == 1:
            return named[0]
        artifacts.sort(key=lambda p: p.stat().st_mtime, reverse=True)
    return artifacts[0]


def export(source, output, image_format, size, attempt):
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=output.parent, prefix=".agy-export-", delete=False) as file:
        staged = Path(file.name)
    try:
        with Image.open(source) as original:
            if original.format == image_format and (not size or tuple(size) == original.size):
                # Keep the provider's original encoding and metadata on a native export.
                shutil.copyfile(source, staged)
                expected = original.size
            else:
                image = ImageOps.exif_transpose(original).convert("RGBA")
                if size:
                    image = ImageOps.fit(image, size, Image.Resampling.LANCZOS)
                if image_format == "JPEG":
                    background = Image.new("RGB", image.size, "white")
                    background.paste(image, mask=image.getchannel("A"))
                    image = background
                options = {"quality": 92} if image_format in {"JPEG", "WEBP"} else {}
                image.save(staged, format=image_format, **options)
                expected = image.size
        with Image.open(staged) as verified:
            verified.load()
            if verified.format != image_format or verified.size != expected:
                raise ValueError("Export failed format or dimension verification")
            width, height = verified.size
        office_attempt("publish", output, attempt)
        # Atomic create in the same directory. Preserve any file that arrived
        # while the service was generating, even after the final Office check.
        os.link(staged, output)
    finally:
        staged.unlink(missing_ok=True)
    print(f"Verified {image_format} {width}x{height}: {output}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--prompt", required=True)
    parser.add_argument("--aspect-ratio", choices=RATIOS, required=True)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--size", nargs=2, metavar=("WIDTH", "HEIGHT"), type=int)
    args = parser.parse_args()

    hive_root = os.environ.get("HIVE_ROOT")
    if not hive_root:
        parser.error("HIVE_ROOT is required")
    if not args.output.is_absolute():
        parser.error("--output must be the absolute path from the Hive assignment")
    hive_path = Path(hive_root).resolve()
    projects = (hive_path / "projects").resolve()
    worktrees = (hive_path.parent / "worktrees").resolve()
    if args.output.is_symlink() or args.output.exists():
        parser.error("Output already exists. Check the existing artifact. Use a new filename for a requested revision.")
    output = args.output.resolve()
    in_projects = output.is_relative_to(projects) and len(output.relative_to(projects).parts) >= 2
    in_worktrees = output.is_relative_to(worktrees) and len(output.relative_to(worktrees).parts) >= 2
    if not (in_projects or in_worktrees):
        parser.error("--output must be inside an assigned Hive project or worker worktree")
    image_format = FORMATS.get(output.suffix.lower())
    if not image_format:
        parser.error("--output must end in .jpg, .jpeg, .png, or .webp")
    if args.size and min(args.size) < 1:
        parser.error("--size dimensions must be positive")

    try:
        attempt = office_attempt("start", output)
    except (OSError, ValueError) as error:
        parser.error(str(error))
    try:
        source = generate(args.prompt, args.aspect_ratio, hive_root)
    except TemporaryServiceError as error:
        report_image_status(hive_root, "generationFailed")
        try:
            office_attempt("retryable", output, attempt)
        except (OSError, ValueError) as rejected:
            parser.exit(1, f"AGY image generation failed: {error}. {rejected}\n")
        parser.exit(1, f"AGY service unavailable: {error}. Office permits one retry.\n")
    except (KeyError, OSError, ValueError, subprocess.TimeoutExpired) as error:
        report_image_status(hive_root, "limited" if LIMIT_ERROR.search(str(error)) else "generationFailed")
        parser.exit(1, f"AGY image generation failed: {error}\n")
    try:
        export(source, output, image_format, args.size, attempt)
    except (OSError, ValueError) as error:
        report_image_status(hive_root, "exportFailed")
        parser.exit(1, f"AGY generated {source}. Export failed: {error}. Do not regenerate.\n")
    report_image_status(hive_root, "exported")


if __name__ == "__main__":
    main()
