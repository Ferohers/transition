---
name: agy-image-production
description: Generate finished artwork with AGY from OpenCode using one strong visual prompt, verify readability and export size, and fall back to Canva if AGY cannot deliver.
---

## Generate and export

When AGY is generating the image, **AGY does the full design**. Your job is to write one clear, well-directed visual prompt with a strong setting, clear focal point, good composition, lighting/mood, and clean readable typography — not to build code-based layouts or design tooling.

- **Keep it simple:** Put the scene/setting, visual style, color palette, layout/composition, exact copy, and readability guidance directly into ONE `--prompt` argument.
- **Do NOT over-engineer:** Do NOT build SVG kits, HTML/browser compositors, Python/Pillow text renderers, or character/font check scripts when AGY is making the image. Only overlay a supplied logo file afterward if the brief explicitly requires placing an exact logo file verbatim.
- For a related set of visuals, reuse the same visual direction and framing rules across prompts.

From OpenCode, run the bundled script via your shell tool (`$AGENT_DIR/.opencode/skills/agy-image-production/scripts/generate-image.py`). Run one command per requested image:

```sh
uv run --python 3.10 --script "$AGENT_DIR/.opencode/skills/agy-image-production/scripts/generate-image.py" \
  --prompt "$VISUAL_BRIEF" --aspect-ratio 3:4 --size 1080 1350 \
  --output "$PWD/output.jpg"
```

Pass an absolute `--output` path inside your assigned workspace (`$PWD` or the declared artifact path). Pass `--size WIDTH HEIGHT` when exact dimensions are requested, and use `.jpg`, `.png`, or `.webp` as requested. Supported ratios are `1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `9:16`, and `16:9` (for 4:5 such as `1080 x 1350`, use `3:4` and leave a little breathing room top/bottom for the centered crop).

The script verifies the saved file's format and dimensions. Inspect the generated image once for overall composition, visual quality, and text readability, then report the finished file path in Hive.

## Attempts and quota

- Budget one AGY generation per requested asset (one retry allowed only if a temporary connection error stopped generation before completion; two attempts max).
- On a quota, rate-limit, or credit error, stop AGY for the assignment and switch to Canva immediately.
- If generation succeeded and only the crop, format, or dimensions need adjustment, reuse that generated image locally instead of regenerating.

## Fall back to Canva

Switch to the Canva MCP (or manual design per `graphic-design-production`) only if AGY fails to produce a usable image or the brief specifically requires an editable Canva design. Download any Canva raster export into the assigned workspace and report the path or editable link in Hive.
