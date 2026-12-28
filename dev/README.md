# Banners and Blades: development files

This folder is not part of the live game. It holds what's needed to keep building it.

- `src/`: the game's source, split into parts. `build.sh` joins them into `index.html` (run it from a folder that has `src/` and writes `index.html` next to it).
- `sim/`: headless balance simulations and browser tests (Node.js; the browser tests need Playwright). Paths point at `../src/`.
- `art/`: every hero portrait, including alternates (for example `astrid_noarmor.jpg`, `jonathan_alt_motto.jpg`) and spares. Hero cards in the game (`por/h/*.webp`) are 300x400 crops of these.

Design docs (Claude Docs): roadmap, hero roster and spin-off brief. Links are in the project instructions.
