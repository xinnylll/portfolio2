# Xinyuan Lan

A full-screen portrait drawn from a precomputed cloud of small glowing dots. Dots leave a ring and arc into place, a band of light crosses the portrait once, and the head turns to follow the cursor light. Portfolio opens a second portrait, Noa Ellsworth, drawn from 66,000 dots.

## Run it

```bash
npm install
npm run dev
```

The dev server prints a local address. The loader follows the portrait file as it downloads. Move the pointer once she has assembled. On a phone, drag across the portrait.

`npm run build` writes a static site to `dist/`. `npm run preview` serves that build. After changing the bust model, run `node scripts/bake-portrait.mjs` to rebuild `src/assets/portrait.bin`.

## Published site

Pushes to `main` build and publish the [GitHub Pages site](https://xinnylll.github.io/portfolio2/).

The site bundles Three.js with the page. Reduced motion skips the flight, the shine, and the head turn.
