---
name: graphic-design-production
description: Design and deliver social graphics, posters, handouts, deck visuals, and ads from a brief. Use for standalone graphics or for output based on supplied brand assets.
---

## Start from the assignment

Read the brief for audience, goal, exact copy, dimensions/format, and any already-supplied local assets. A missing brand kit is fine for standalone visuals — pick a strong direction and move forward.

## Choose ONE production path (do not mix them)

### 1. AGY Image Generation (default for posters, social graphics, ads, and hero visuals)

When using AGY, switch immediately to `agy-image-production` and **do not use other design skills**:
- Write **one** complete, well-directed visual prompt (setting/scene, mood/lighting, strong focal point, clean composition, readable copy, wordmark placement) and run AGY once directly to the final output path.
- **Never** write Pillow/Python crop, zoom, or compositing scripts (`_check*`, `_z_*`), letter-by-letter inspection loops, SVG kits, HTML compositors, or web-scraping scripts to download logos.
- If a required input image, logo, or crop does not fit the requirement, ask the human via Inbox (`md-hive ask`) to provide the cropped/ready asset or confirm the ratio instead of attempting AI cropping in Python.
- View the finished image at most once as a whole and deliver it right away.

### 2. Non-AGY Manual Design (ONLY when AGY is NOT used)

Act as a hands-on layout designer **only** when the brief specifically requires non-AGY work (editable Canva design, vector/SVG artwork, multi-page deck/print PDF) or when AGY is unavailable:
- For Canva briefs, use the Canva MCP if connected and export into the assigned project.
- For manual vector, layout, or print deliverables, design directly in SVG/HTML/PDF/raster with clear hierarchy, contrast, consistent margins, and requested print dimensions/bleed.

Report the saved output path(s), format, and dimensions clearly in Hive.
