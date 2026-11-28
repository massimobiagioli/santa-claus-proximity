# ADR-008 — 5V protection on the ECHO pin

- **Status**: Accepted
- **Date**: 2025-10-12

## Context

The HC-SR04 is powered at 5V and its `ECHO` pin can drive a 5V high level.
The RP2040 GPIOs are **not 5V-tolerant**: connecting it directly exposes the pin to
damage. The `lib/hcsr04.py` driver points this out in its docstring ("the pin should be
protected with 1k resistor").

## Decision

The HC-SR04 `ECHO` pin must be connected to `GP14` **through protection** toward 3.3V.
The recommended solution is a resistor divider (e.g. 1kΩ / 2kΩ) or a level shifter, so
that the voltage on the GPIO stays within the RP2040 limits.

The `TRIG` pin (sensor input) can be driven directly from `GP15`, because the Pico
provides 3.3V and the sensor accepts it as a high level.

## Consequences

- `GP14` receives a safe level; the pin is protected against overvoltage.
- Wiring requires an extra component compared to the minimal diagram.
- The wiring documentation must show the protection, not just the connections.
- Without the divider the system may work but risks failure: not acceptable.

## References

- `lib/hcsr04.py`
- `README.md`
- `pico-hardware-wiring` skill
