# 8085 Timing Lab

A dependency-free, responsive web application that parses Intel 8085 assembly and generates interactive SVG timing diagrams from structured machine-cycle definitions.

## Run

Open `index.html` directly, or use any static server:

```powershell
npx serve .
```

Then open the local URL printed by `serve`. The checked-in browser bundle also allows direct `index.html` opening without ES-module/CORS errors.

When changing `src/8085.js` or `src/app.js`, regenerate the direct-browser bundle:

```powershell
npm run build
```

## Test

```powershell
npm test
npm run check
```

## Architecture

- `index.html` — focused dashboard and entry point.
- `visualizer.html` — instruction input, waveform, inspectors, and explanation.
- `instructions.html` — searchable instruction explorer; selecting a card opens it in the visualizer.
- `references.html` — source traceability and timing-model status.
- `src/8085.js` — instruction vocabulary, validation, opcode encoding, cycle plans, and T-state expansion.
- `src/app.js` — UI state, SVG waveform renderer, inspector, animation, and instruction explorer.
- `styles.css` — responsive light/dark engineering interface.
- `test/engine.test.js` — parser, opcode, timing, conditional, control-signal, I/O, and sequence tests.
- `REFERENCE_NOTES.md` — traceability, verified facts, and explicit limitations.

The three secondary pages are generated from the shared HTML shell by `tools/build-pages.mjs`, keeping navigation and application markup consistent.

The parser recognizes the official documented 8085 mnemonic vocabulary and operand families. Timing is assembled dynamically from reusable opcode-fetch, memory-read/write, I/O-read/write, and internal-cycle primitives. Unknown runtime values are labeled symbolically rather than guessed.
