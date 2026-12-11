# /// script
# dependencies = ["pillow==12.2.0"]
# ///

"""Generate one AGY image and publish a verified raster export to Hive."""

import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import time
from urllib.parse import unquote, urlsplit
from uuid import UUID

from PIL import Image, ImageOps


FORMATS = {".jpg": "JPEG", ".jpeg": "JPEG", ".png": "PNG", ".webp": "WEBP"}
RATIOS = ("1:1", "2:3", "3:2", "3:4", "4:3", "9:16", "16:9")
LIMIT_ERROR = re.compile(r"\b(?:quota|resource[_ ]exhausted|rate[ -]limit|too many requests|429|credits?\s+(?:exhausted|depleted))\b", re.I)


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


def supported_effort_args(workspace):
    effort = os.environ.get("MD_AGY_EFFORT", "medium")
    if effort == "cli-default":
        return []
    if effort not in {"low", "medium", "high", "xhigh", "max"}:
        raise ValueError("Unsupported Office AGY effort")
    try:
        probe = subprocess.run(
            ["agy", "--output-format=json", "--print=/effort"], cwd=workspace,
            stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=8,
        )
        response = json.loads(probe.stdout) if probe.returncode == 0 else {}
        command = response.get("command", {})
        if response.get("status") == "SUCCESS" and command.get("name") == "effort":
            support = command["data"]
            if support.get("adjustable"):
                for level in (effort, "medium"):
                    if level in support.get("available", []):
                        return [f"--effort={level}"]
    except (KeyError, ValueError, subprocess.TimeoutExpired):
        pass
    return []


def generate(prompt, ratio):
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
                *supported_effort_args(workspace),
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
        raise ValueError(reason or f"AGY did not return a successful result (exit {run.returncode})")

    response = (result.get("response") or "").strip()
    detail = f". AGY reported: {response[-500:]}" if response else ""
    try:
        conversation = str(UUID(result["conversation_id"]))
        brain = (Path.home() / ".gemini/antigravity-cli/brain").resolve(strict=True)
        directory = (brain / conversation).resolve(strict=True)
    except (KeyError, ValueError, FileNotFoundError) as error:
        raise ValueError(f"AGY returned no image conversation{detail}") from error
    if directory.parent != brain:
        raise ValueError("AGY conversation directory resolved outside its artifact store")
    return select_artifact(directory, response, detail)


def select_artifact(directory, response, detail=""):
    artifacts = {
        path for path in directory.iterdir()
        if path.suffix.lower() in FORMATS and not path.is_symlink() and path.is_file()
    }
    reported = set()
    for match in re.finditer(r"\]\((file://[^\)\r\n]+)\)|`([^`\r\n]+)`", response):
        value = match.group(1) or match.group(2)
        if value.startswith("file:"):
            url = urlsplit(value)
            if url.netloc or url.query or url.fragment:
                continue
            value = unquote(url.path)
        path = Path(value)
        if path in artifacts:
            reported.add(path)
    if len(reported) == 1:
        return next(iter(reported))
    if not reported and len(artifacts) == 1:
        return next(iter(artifacts))
    raise ValueError(
        f"AGY artifact selection is ambiguous or empty ({len(artifacts)} images in conversation, "
        f"{len(reported)} distinct valid reported paths){detail}"
    )


def export(source, output, image_format, size):
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=output.parent, prefix=".agy-export-", delete=False) as file:
        staged = Path(file.name)
    try:
        with Image.open(source) as original:
            image = ImageOps.exif_transpose(original).convert("RGBA")
            if size:
                image = ImageOps.fit(image, size, Image.Resampling.LANCZOS)
            if image_format == "JPEG":
                background = Image.new("RGB", image.size, "white")
                background.paste(image, mask=image.getchannel("A"))
                image = background
            options = {"quality": 92} if image_format in {"JPEG", "WEBP"} else {}
            image.save(staged, format=image_format, **options)
        with Image.open(staged) as verified:
            verified.load()
            if verified.format != image_format or verified.size != image.size:
                raise ValueError("Export failed format or dimension verification")
            width, height = verified.size
        staged.replace(output)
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
    projects = (Path(hive_root) / "projects").resolve()
    output = args.output.resolve()
    if not output.is_relative_to(projects) or len(output.relative_to(projects).parts) < 2:
        parser.error("--output must be inside an assigned Hive project")
    image_format = FORMATS.get(output.suffix.lower())
    if not image_format:
        parser.error("--output must end in .jpg, .jpeg, .png, or .webp")
    if args.size and min(args.size) < 1:
        parser.error("--size dimensions must be positive")

    try:
        source = generate(args.prompt, args.aspect_ratio)
    except (KeyError, OSError, ValueError, subprocess.TimeoutExpired) as error:
        report_image_status(hive_root, "limited" if LIMIT_ERROR.search(str(error)) else "generationFailed")
        parser.exit(1, f"AGY image generation failed: {error}\n")
    try:
        export(source, output, image_format, args.size)
    except (OSError, ValueError) as error:
        report_image_status(hive_root, "exportFailed")
        parser.exit(1, f"AGY generated {source}. Export failed: {error}\n")
    report_image_status(hive_root, "exported")


if __name__ == "__main__":
    main()
