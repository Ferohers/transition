# Frontend Roadmap

The Office serves the app shell and PixiJS floor from `web/assets`. Feature code can live in named ES modules under `web/src` and be imported by the existing shell. The voice feature uses this approach.

## Current source boundaries

- `web/src/voice-session.js` owns voice modes, microphone selection, and connection cleanup. `gemini-live.js` owns the Gemini WebSocket and audio graph. `voice-controls.js` uses the existing Settings and composer primitives. Office tools and the OpenAI SDK are supplied by the shell.
- `web/cth-web.js` uses the shared `/api/v1/startup` snapshot, then routes browser commands and events to Rust. Rust owns queues, scheduling, blockers, and agent lifecycles.
- English ships with the app's internationalization runtime. The other language dictionaries load from `web/assets/locales` on initial selection or a language change. Locale imports resolve within the same asset release as the requesting module.

## Verification

Use the Node version in `web/.node-version`. From `web/`, run `npm ci` and `npm run check` for syntax checks, TypeScript checking of the voice modules, and the Node tests.

For a local Office server, install the Chromium headless shell with `npx playwright install --only-shell chromium`, then run `npm run smoke`. The smoke test defaults to `http://127.0.0.1:3110`. Set `OFFICE_SMOKE_URL` for a different local port. CI and image builds share the web check. The image workflow also renders the Office home in Chromium with voice controls enabled before publishing.

## Next surfaces

Extract one feature at a time, starting with frequently edited Settings sections and composer actions. Keep the existing design tokens and components as each surface moves. Add named imports that can be tested directly, and keep large screens and language assets out of the initial request graph when the home page does not use them.
