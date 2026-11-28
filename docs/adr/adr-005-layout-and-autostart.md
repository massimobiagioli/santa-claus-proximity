# ADR-005 — Project layout and autostart with main.py

- **Status**: Accepted
- **Date**: 2025-10-12

## Context

The Pico must start on its own when powered, without manual intervention, and the code
must stay organized so that drivers and logic are separate and easy to copy onto the
device.

## Decision

- `main.py` at the root of the Pico filesystem: MicroPython runs it **on boot**.
- Drivers in `lib/` (`hcsr04.py`, `uart_mp3.py`), importable because `lib/` is on the
  runtime `sys.path`.
- Sample audio tracks live in `mp3/` in the repository and are copied to the YX5300 SD
  card, not to the Pico flash.
- Documentation in `docs/`, agent skills in `.opencode/skills/`.

## Consequences

- Deploy = copy `main.py` and `lib/`, then reset (`pico-deploy` skill).
- Application logic stays in `main.py`; drivers do not import `main`.
- The SD card is separate from flash: two archives, two update flows.
- The wiring diagram stays in `README.md`.

## References

- `main.py`
- `lib/`
- `pico-deploy` skill
