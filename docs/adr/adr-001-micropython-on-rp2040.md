# ADR-001 — MicroPython on Raspberry Pi Pico (RP2040)

- **Status**: Accepted
- **Date**: 2025-10-12

## Context

We need firmware for an interactive Christmas decoration, with a cheap
microcontroller, USB for deployment and no networking requirement. The team wants to
iterate quickly without a complex C toolchain.

## Decision

Use **MicroPython** on a **Raspberry Pi Pico (RP2040)**. The firmware consists of
`main.py` (autostart) and modules in `lib/`, with drivers built on `machine.Pin`,
`machine.UART` and `machine.time_pulse_us`.

## Consequences

- Simple deployment and debugging via the REPL/serial monitor, no compilation.
- RAM and GC constraints to respect (avoid allocations in the loop).
- Lower performance than C, acceptable for this application.
- Dependency on the MicroPython runtime installed on the Pico.

## References

- `main.py`
- `docs/STACK.md`
