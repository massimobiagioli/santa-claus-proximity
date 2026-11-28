# ADR-002 — Proximity detection with HC-SR04 and a 10 cm threshold

- **Status**: Accepted
- **Date**: 2025-10-12

## Context

The trigger for the effect is a person getting close. We need a cheap, reliable sensor
that is easy to interface with the Pico and detects presence without contact.

## Decision

Use an **HC-SR04** ultrasonic sensor, driven by `lib/hcsr04.py` through
`machine.time_pulse_us`. Distance is read in centimeters with `distance_cm()`.
The trigger fires when `distance < DISTANCE_THRESHOLD_CM`, with
`DISTANCE_THRESHOLD_CM = 10`.

Pins fixed: `TRIG = GP15`, `ECHO = GP14`.
A sensor timeout (`ERR_TIMEOUT = -1.0`) is logged as a warning and does **not** trigger
playback.

## Consequences

- Detection within ~10 cm: suitable for an object that is almost touched.
- The measurement can fail (timeout, out of range): handled explicitly.
- The `ECHO` pin is 5V and requires protection (see ADR-008).
- Threshold and pins are constants: changing them requires a new ADR.

## References

- `main.py`
- `lib/hcsr04.py`
- `README.md`
