# Doorplan

A visitor needs to get from Lantern Square to their seat after a lift outage. Compare a 35-metre level foyer route with one companion seat and a 95-metre level east arcade route with two. The west stairs are visible as a rejected option. Change your party preference to redraw the route, seat assignment, distance and walking notes. Print the selected route card. Lantern Hall is fictional and the plan is schematic.

## Run and reproduce

Use Node.js 22.12 or later. Run `npm ci`, then `npm run dev`. Use `npm test` for the scenario invariants and `npm run build` for the static site in `dist/`. The relative Vite base supports subdirectory hosting. With the dev server running, use `npm run verify -- http://localhost:5173` for desktop and mobile Playwright checks. It defaults to installed Edge. Set `BROWSER_CHANNEL=chrome` if needed.

## How the UI is generated

The public app replays actual OpenUI Lang responses from Qwen2.5 3B through the official [OpenUI React renderer](https://github.com/thesysdev/openui). Each response instantiates a registered domain component. The component uses an allowlisted scenario identifier to select the corresponding local facts, graphics and controls. The prompt, unedited output, model settings and generation date are available in [captures](./captures/). The source disclosure in the app displays the selected program.

The component and capture workflow follows [Ahmad Adi’s OpenUI Forge skill](https://github.com/OthmanAdi/openui-forge). To make new local captures, start Ollama on port 11434, install `qwen2.5:3b`, then run `npm run capture`. The regeneration script rejects an unexpected component or scenario selection. Re-run the tests and rebuild after generating captures. Public visitors can use all controls offline after loading the site. MIT licensed.
