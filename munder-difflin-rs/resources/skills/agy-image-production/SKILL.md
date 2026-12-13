---
name: agy-image-production
description: Generate raster artwork with AGY from OpenCode, verify exact exports in the assigned Hive project, and use Canva when AGY cannot produce a usable asset.
---

## Generate and export

From OpenCode, use its shell tool to run the bundled script in the current session. The script calls `agy --dangerously-skip-permissions` in print mode for one image, uses the signed-in Office account, runs each generation in a fresh temporary directory, and resolves the source from that run's conversation ID.

Use the `scripts/generate-image.py` file relative to this skill's installed directory. In a managed OpenCode agent it is normally at `$AGENT_DIR/.opencode/skills/agy-image-production/scripts/generate-image.py`. Run one command per requested image. Pass the visual brief as one quoted argument. Keep layout instructions, approved visual details, and crop requirements in that brief.

Specify the medium, palette, composition, typography, exact copy (including exact non-ASCII characters such as Turkish İ/ı/Ş/ş/Ğ/ğ/Ö/ö/Ü/ü/Ç/ç), and crop space directly in ONE visual brief so AGY renders the finished design in a single call. Do NOT waste turns building a custom HTML/browser text compositor unless the user explicitly asks for programmatic layout. Only overlay an official vector/PNG logo file with Pillow afterward if the brief requires placing a supplied logo verbatim. For a related set, reuse the same visual direction across briefs.

```sh
uv run --python 3.10 --script "$AGENT_DIR/.opencode/skills/agy-image-production/scripts/generate-image.py" \
  --prompt "$VISUAL_BRIEF" --aspect-ratio 3:4 --size 1080 1350 \
  --output "$PWD/output.jpg"
```

Pass an absolute `--output` path inside your assigned workspace (`$PWD`, whether that is `hive/projects/<project>` or your isolated temp worktree). Use the declared artifact path when supplied. Pass the requested export dimensions as `--size WIDTH HEIGHT` in pixels and use `.jpg`, `.png`, or `.webp` for the requested format. The supported generation ratios are `1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `9:16`, and `16:9`. Use the requested ratio when supported, otherwise choose the closest source ratio and leave crop room on the affected edges. For a 4:5 export such as 1080 × 1350, generate at `3:4` and leave room at the top and bottom for the centered crop. Omit `--size` only when the brief allows native dimensions. If the requested ratio and pixel dimensions conflict, confirm which to deliver before generating.

A JPEG source stays opaque when converted to PNG or WebP. If the brief requires transparency, use an appropriate background removal or design tool and verify the exported alpha channel.

The script reopens the encoded export and reports the verified format, dimensions, and path. Check it visually against the brief and brand assets. Report the exact export in Hive. For a managed temp, use the outbox path in the launch instructions with the worker ID's original capitalization.

## Attempts and quota

- Budget one AGY generation per requested asset. A second attempt is allowed only after a clearly temporary connection or service failure when AGY confirms that generation did not complete. Two attempts is the ceiling, including an attempt already made for the same asset before a handoff. If a timeout leaves completion uncertain, move to Canva.
- On a quota, rate-limit, or credit error, stop AGY for the entire assignment and switch to Canva immediately. If the reset time is needed for the handoff, check `agy usage --json` once or use the Office **Usage limits** panel. That status is for model groups. An image request can still be refused while that panel shows remaining usage. Leave account, model, and credit settings as configured and continue with the fallback.
- Correct invalid dimensions or paths before invoking AGY. If generation succeeded and the output needs a different crop, format, or size, reuse the generated image and fix the export locally. If the asset is unusable, proceed to Canva. Log the provider, attempt count, and reason for any fallback in the Hive handoff.

## Fall back to Canva

Use the connected Canva MCP if AGY fails to produce a usable image or the brief requires an existing or editable Canva design. For raster deliverables, download the Canva export to the assigned Hive project and verify that it opens at the requested format and dimensions before reporting completion. If Canva is unavailable or its creation quota is exhausted, report the blocker in Hive and hand off any verified assets already produced. Include the editable Canva link when the brief calls for it.
