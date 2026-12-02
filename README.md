# 8085 Timing Lab

A responsive Next.js application that parses Intel 8085 assembly and generates interactive SVG timing diagrams from structured machine-cycle definitions.

## Run

Install dependencies and start the Next.js development server:

```powershell
npm install
npm run dev
```

Then open the local URL printed by Next.js. Create a production build with:

```powershell
npm run build
```

## Test

```powershell
npm test
npm run check
```

## Architecture

- `app/` — Next.js App Router pages, shared layout, metadata, and client bootstrap.
- `/visualizer` — instruction input, waveform, inspectors, and explanation.
- `/instructions` — searchable instruction explorer; selecting cards opens them in the visualizer.
- `/references` — source traceability and timing-model status.
- `src/8085.js` — instruction vocabulary, validation, opcode encoding, cycle plans, and T-state expansion.
- `src/app.js` — client-side UI state, SVG waveform renderer, inspector, animation, and instruction explorer.
- `styles.css` — responsive light/dark engineering interface.
- `test/engine.test.js` — parser, opcode, timing, conditional, control-signal, I/O, and sequence tests.
- `REFERENCE_NOTES.md` — traceability, verified facts, and explicit limitations.

The App Router exposes dashboard, visualizer, instruction, reference, and settings routes from a shared application shell.

The parser recognizes the official documented 8085 mnemonic vocabulary and operand families. Timing is assembled dynamically from reusable opcode-fetch, memory-read/write, I/O-read/write, and internal-cycle primitives. Unknown runtime values are labeled symbolically rather than guessed.
