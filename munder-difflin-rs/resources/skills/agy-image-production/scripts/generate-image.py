# /// script
# dependencies = ["pillow==12.2.0"]
# ///

"""Generate one AGY image and publish a verified raster export to Hive."""

import argparse
import json
import os
from pathlib import Path
import subprocess
import tempfile
from uuid import UUID

from PIL import Image, ImageOps


FORMATS = {".jpg": "JPEG", ".jpeg": "JPEG", ".png": "PNG", ".webp": "WEBP"}
RATIOS = ("1:1", "2:3", "3:2", "3:4", "4:3", "9:16", "16:9")


def generate(prompt, ratio):
    brief = (
        f"Use the built-in image-generator to generate a single image at {ratio}. "
        "Treat the description as a visual brief. Keep important content clear of the edges "
        "for cropping. Return the exact artifact path. Use only the image generator. "
        "Leave workspace files untouched.\n\n"
        f"Visual brief:\n{prompt}"
    )
    with tempfile.TemporaryDirectory(prefix="office-agy-image-") as workspace:
        run = subprocess.run(
            [
                "agy", "--dangerously-skip-permissions", "--disable-slash-commands",
                "--output-format", "stream-json", "--print-timeout", "120s",
                f"--print={brief}",
            ],
            cwd=workspace,
            stdin=subprocess.DEVNULL,
            capture_output=True,
            text=True,
            timeout=135,
        )
    if run.returncode:
        raise ValueError(f"AGY exited {run.returncode}: {run.stderr.strip()[-500:]}")

    events = [json.loads(line) for line in run.stdout.splitlines() if line.strip()]
    result = next((event["result"] for event in reversed(events) if event["event"] == "result"), {})
    if result.get("status") != "SUCCESS":
        raise ValueError(result.get("error") or "AGY did not return a successful result")

    conversation = str(UUID(result["conversation_id"]))
    brain = (Path.home() / ".gemini/antigravity-cli/brain").resolve(strict=True)
    directory = (brain / conversation).resolve(strict=True)
    if directory.parent != brain:
        raise ValueError("AGY conversation directory resolved outside its artifact store")
    artifacts = [
        path for path in directory.iterdir()
        if path.suffix.lower() in FORMATS and not path.is_symlink() and path.is_file()
    ]
    if len(artifacts) != 1:
        raise ValueError(f"Expected one image in the AGY conversation, found {len(artifacts)}")
    return artifacts[0]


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
        export(generate(args.prompt, args.aspect_ratio), output, image_format, args.size)
    except (KeyError, OSError, ValueError, subprocess.TimeoutExpired) as error:
        parser.exit(1, f"AGY image export failed: {error}\n")


if __name__ == "__main__":
    main()
