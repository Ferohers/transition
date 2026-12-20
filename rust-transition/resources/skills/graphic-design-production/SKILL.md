---
name: graphic-design-production
description: Design and deliver social graphics, posters, handouts, deck visuals, and ads from a brief. Use for standalone graphics or for output based on supplied brand assets.
---

## Start from the assignment

Read the brief for audience, goal, exact copy, dimensions/format, and any already-supplied local assets. A missing brand kit is fine for standalone visuals — pick a strong direction and move forward.

## Generated artwork

Use the generator the operator chose. Otherwise prefer AGY when available and use `agy-image-production` for its helper. Apply the same review to browser generators, MCPs, native image tools and future providers.

- Give the tool one complete prompt per requested asset. Include the subject, scene, composition, mood, palette, wordmark and exact copy with accents. Let the generator handle the lettering.
- Follow the tool’s normal workflow. Keep its native format and resolution and choose the closest supported ratio for preferences. A destination platform alone does not require conversion. Do not repeat a pending submission or spend credits on speculative variations.
- For a browser download, use `"$MD_BROWSER_CLI" browse download <ref> <filename>` on the download control. Read the file in `$AGENT_DIR/tmp` and place the original in the project with its real extension. Leave browser profiles and shared downloads alone.
- Review the final image once as a whole for obvious defects. Report actual dimensions, format, path and visible issues. If text is unclear, say so. Do not claim a character-by-character verification. Skip Pillow zoom crops, glyph checks, font installation, recomposition and resizing. A delegated checklist alone does not justify these steps.
- Only perform additional processing or a detailed audit when the operator explicitly asks. Resolve an incompatible hard requirement before spending credits. Follow the selected tool’s retry and quota limits.

## Manual design

For editable designs, layout, vector work or a permitted manual fallback, check the fonts and glyphs you actually typeset. Use Canva when requested and connected. Verify the final exported layout and required dimensions. Report the project file, dimensions and format through Hive.
