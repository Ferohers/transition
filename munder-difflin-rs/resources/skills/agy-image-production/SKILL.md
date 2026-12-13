---
name: agy-image-production
description: Generate finished artwork with AGY in one pass from a single strong visual prompt, without Pillow/Python crop-zoom or manual compositing loops.
---

## One-pass AGY rule

When using AGY, **AGY does 100% of the visual design, layout, typography, and wordmarks**. Do **not** load or combine other design skills (`image`, manual SVG/HTML/Canvas workflows, or Pillow pipelines).

- **Tell AGY once, properly:** Put the entire visual direction — scene/setting, lighting and mood, color palette, focal composition, crisp readable copy, and any wordmark placement — into ONE `--prompt` argument.
- **Write directly to the final output path:** Generate straight to the requested `--output` file (e.g. `graphics/post.png`) — do not create intermediate `-raw` files just to post-process them.
- **NEVER write Pillow / Python / ImageMagick crop-zoom or compositing scripts:** Do NOT slice zoomed-in `_check*` / `_z_*` letter crops, do NOT run letter-by-letter inspection loops, and do NOT scrape the web or Wayback Machine for logo files.
- **One-look delivery:** After `generate-image.py` finishes and reports the saved format/dimensions, view the finished image **at most once** as a whole, then deliver the path immediately in Hive.

## Run AGY

Run the bundled script once per requested image (`$AGENT_DIR/.opencode/skills/agy-image-production/scripts/generate-image.py`):

```sh
uv run --python 3.10 --script "$AGENT_DIR/.opencode/skills/agy-image-production/scripts/generate-image.py" \
  --prompt "$VISUAL_BRIEF" --aspect-ratio 3:4 --size 1080 1350 \
  --output "$PWD/output.jpg"
```

Pass an absolute `--output` path inside your assigned workspace (`$PWD` or the declared artifact path), `--size WIDTH HEIGHT` when exact dimensions are requested, and `.jpg`, `.png`, or `.webp` as requested. Supported ratios: `1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `9:16`, `16:9` (for 4:5 such as `1080 x 1350`, use `3:4` and leave light breathing room top/bottom).

## Attempts and fallback

- Budget **one** AGY generation per requested asset. Only retry once if a temporary connection or service error stopped generation before an image was produced (two attempts max).
- On a quota, rate-limit, or credit error, stop AGY for the assignment and switch to Canva (or manual design if Canva is unavailable).
- Only if the user/brief already placed an exact logo file on disk inside the project or Brand Kit AND explicitly required overlaying that exact file may you composite that local file once — never hunt the web for one.
