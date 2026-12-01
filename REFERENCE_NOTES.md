# 8085 timing reference notes

## Workspace survey

The workspace contained eight PDFs (859 pages total). The timing-specific material used by the implementation is concentrated in:

- `Microprocessor_Ramesh_S_Gaonkar.pdf`, PDF pages 98–113: signal requirements and worked timing diagrams for `MOV A,B`, `MVI A,45H`, `LXI H,F045H`, `MOV A,M`, and `MOV M,A`.
- `rohini_93785831170.pdf`, pages 1–5: T-state and machine-cycle definitions; opcode fetch, memory read, memory write, and I/O read waveforms. The document attributes its figures to R. S. Gaonkar, textbook pages 65–68.

The remaining PDFs were inventoried and keyword-indexed. Some concern digital timing, Chisel, or broader microprocessor/microcontroller course content rather than 8085 bus timing. They were not used to invent instruction-specific transfers.

## Verified cycle primitives

| Cycle | T-states | IO/M | S1 | S0 | Active control |
|---|---:|---:|---:|---:|---|
| Opcode fetch | 4 | 0 | 1 | 1 | RD low during data transfer |
| Memory read | 3 | 0 | 1 | 0 | RD low during data transfer |
| Memory write | 3 | 0 | 0 | 1 | WR low during data transfer |
| I/O read | 3 | 1 | 1 | 0 | RD low during data transfer |
| I/O write | 3 | 1 | 0 | 1 | WR low during data transfer |

For bus cycles, the address appears in T1 and ALE pulses high so external hardware can latch AD7–AD0. The multiplexed AD bus then changes to data. `RD` and `WR` are active-low.

## Modeling policy and limitations

- The renderer is data-driven: it expands instruction plans into shared cycle primitives, then into T-states and signal values.
- When a runtime register or memory value is unknown, the diagram says `HL/SP`, `DATA`, or `PORT DATA`; it does not fabricate a numeric value.
- Internal/bus-idle states are shown as passive. Exact undocumented internal transitions are not guessed.
- READY-induced wait states and interrupt-acknowledge waveforms are not yet user-configurable.
- Conditional `CALL` and `RET` expose taken/not-taken paths. Conditional jumps fetch their full address on either path.
- This is an educational bus model, not an electrical simulator. Edge placement is schematic within each T-state.
