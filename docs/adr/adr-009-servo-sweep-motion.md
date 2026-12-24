# ADR-009 — Servo sweep motion during playback

- **Status**: Accepted
- **Date**: 2026-11-28

## Context

The decoration should move while the song plays. A small hobby servo (SG90 class) is added
to the circuit. The servo is an output driven by the existing FSM: it must sweep during
`STATE_PLAYING`, return to its starting (resting) position when leaving that state, and it
must not buzz or draw holding current while the system is idle.

The RP2040 GPIOs are 3.3V and not 5V-tolerant. The servo is a 5V device whose control
signal is an input, so a 3.3V high level is acceptable for the SG90; power comes from the
5V rail with a common ground.

## Decision

- **Signal pin**: `GP16` (free; `GP0`/`GP1` are UART0, `GP14`/`GP15` are the HC-SR04).
- **Power**: 5V from `VBUS`, common `GND` with the Pico and the other modules. If the
  servo causes brownouts or jitter, power it from a separate 5V supply with a common
  `GND`.
- **PWM**: 50 Hz, 20 ms period. Pulse width 500–2500 µs over 0–180°.
- **Resting position**: 90° (1.5 ms pulse), the central starting position.
- **Sweep**: from 45° to 135°, 1° per step, one step every 40 ms, reversing direction at
  each limit. The sweep is non-blocking: the driver advances one step when
  `ticks_diff(now_ms, last_step_ms) >= 40`. *(The step interval became a tunable constant
  set from `main.py` in ADR-011.)*
- **Idle (no buzz)**: after the sweep ends the servo is driven back to 90°, held for
  `REST_SETTLE_MS = 500` ms so it physically settles, then the PWM is deinitialized.
  Without pulses the servo has no holding torque and does not buzz. The same rest
  procedure runs at boot so the servo starts centered.

## Consequences

- The servo sweeps for the whole `PLAYBACK_DURATION_MS` window without blocking the FSM
  loop or the playback timer.
- Idle is silent and draws no servo holding current.
- `GP16` is now reserved for the servo; changing it requires a new ADR.
- The loop sleeps more often while playing (20 ms) than while idle (300 ms) to make the
  sweep smooth; the HC-SR04 polling rate in idle is unchanged.
- A separate 5V supply may be needed if `VBUS` cannot deliver the servo current peaks.

## References

- `lib/servo.py`
- `main.py`
- `README.md`, `docs/STACK.md`
- `servo-motion` skill
- ADR-002, ADR-003 (pinout), ADR-004 (FSM and playback window)
