---
name: agy-image-production
description: Generate raster artwork with AGY from OpenCode, verify exact exports in the assigned Hive project, and use Canva when AGY cannot produce a usable asset.
---

## Generate and export

From OpenCode, use its shell tool to run the bundled script in the current session. The script calls `agy --dangerously-skip-permissions` in print mode for one image, uses the signed-in Office account, runs each generation in a fresh temporary directory, and resolves the source from that run's conversation ID.

Use the `scripts/generate-image.py` file relative to this skill's installed directory. In a managed OpenCode agent it is normally at `$AGENT_DIR/.opencode/skills/agy-image-production/scripts/generate-image.py`. Run one command per requested image. Pass the visual brief as one quoted argument. Keep layout instructions, approved visual details, and crop requirements in that brief.

Specify the medium, palette, composition, and space needed for layout. When a design needs exact copy or brand typography, leave space in the generated artwork and add the approved text during layout. For a related set, reuse the same visual direction across briefs.

```sh
uv run --python 3.10 --script "$AGENT_DIR/.opencode/skills/agy-image-production/scripts/generate-image.py" \
  --prompt "$VISUAL_BRIEF" --aspect-ratio 3:4 --size 1080 1350 \
  --output "$PROJECT_DIR/output.jpg"
```

Set `PROJECT_DIR` to the exact absolute Hive project path from the assignment. An isolated temp's current directory can be a separate worktree. Use the declared artifact path when supplied. For a 4:5 deliverable use a 3:4 source with headroom for the crop, then provide the exact requested width and height. Other source ratios are `1:1`, `2:3`, `3:2`, `4:3`, `9:16`, and `16:9`. Omit `--size` when native dimensions are acceptable. The output extension selects JPEG, PNG, or WebP.

A JPEG source stays opaque when converted to PNG or WebP. If the brief requires transparency, use an appropriate background removal or design tool and verify the exported alpha channel.

The script reopens the encoded export and reports the verified format, dimensions, and path. Check it visually against the brief and brand assets. Report the exact export in Hive. For a managed temp, use the outbox path in the launch instructions with the worker ID's original capitalization.

## Fall back to Canva

Use the connected Canva MCP if AGY fails to produce a usable image or the brief requires an existing or editable Canva design. Check the relevant tool when needed and report missing access if it prevents delivery. For raster deliverables, download the Canva export to the assigned Hive project and verify that it opens at the requested format and dimensions before reporting completion. Include the editable Canva link when the brief calls for it.
