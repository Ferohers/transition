---
name: graphic-design-production
description: Design and deliver social graphics, posters, handouts, deck visuals, and ads from a brief. Use for standalone graphics or for output based on supplied brand assets.
---

## Start from the assignment

Read the brief for audience, goal, exact copy, dimensions/format, and any supplied assets. A missing brand kit is fine for standalone visuals — pick a strong visual direction and move forward without asking unnecessary questions.

## Choose a production path

### 1. AGY Image Generation (default for posters, social graphics, ads, and hero visuals)

When generating an image with AGY (`agy-image-production`), let AGY do the visual design:
- Focus strictly on writing **one great prompt**: clear setting/scene, lighting and mood, strong focal point, clean composition, high-contrast readable typography, and the exact requested copy.
- Call `agy-image-production` with the requested aspect ratio and size, check the output once for visual quality and text readability, and deliver it.
- Do **not** build SVG kits, HTML/Pillow text compositors, or character/font check scripts when AGY is creating the image.

### 2. Non-AGY Design (only when AGY is NOT used)

Act as a hands-on layout designer **only** when the brief specifically asks for non-AGY work (an editable Canva design, vector/SVG artwork, a multi-page deck/print PDF) or when AGY is unavailable:
- For Canva briefs, use the Canva MCP if connected and export the result into the assigned project.
- For manual vector, layout, or print deliverables, design directly in SVG/HTML/PDF/raster with clear hierarchy, contrast, consistent margins, and any requested print dimensions or bleed.

Report the saved output path(s), format, and dimensions clearly in Hive.
