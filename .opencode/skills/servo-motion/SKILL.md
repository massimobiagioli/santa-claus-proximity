---
name: servo-motion
description: Use when wiring or driving the SG90-class servo on GP16, tuning the PWM sweep parameters, or fixing servo jitter/buzz at idle. Trigger on "servo", "SG90", "GP16", "PWM servo", "sweep", "servo buzz", "servo jitter", "rest position", "servo does not move".
---

# Servo motion

A small hobby servo (SG90 class) animates Santa while the firmware is in `STATE_PLAYING`.
The driver is `lib/servo.py`; the decision is ADR-009.

## Wiring

| Servo | Pico | Notes |
| --- | --- | --- |
| `VCC` | `VBUS` (5V) | use a separate 5V supply with common `GND` if `VBUS` browns out |
| `GND` | `GND` | common ground with Pico, HC-SR04 and YX5300 |
| `PWM` / signal | `GP16` | 3.3V high level is accepted by the SG90 |

- Do **not** power the servo from `3V3`.
- Servo current peaks are much higher than the idle draw: brownouts reset the Pico or
  corrupt UART. If the Pico resets when the servo starts, switch to a separate 5V supply.
- Keep the servo `GND` common with the Pico even with a separate supply.

## PWM parameters (ADR-009)

| Parameter | Value |
| --- | --- |
| Frequency | 50 Hz (20 ms period) |
| Pulse range | 500–2500 µs for 0–180° |
| Rest angle | 90° (1.5 ms) |
| Sweep range | 45°–135° |
| Step | 1° every `SERVO_SWEEP_STEP_INTERVAL_MS` (60 ms in `main.py`), reversing at the limits |
| Settle before detach | 500 ms |

`GP16` maps to PWM slice 0; the UART pins `GP0`/`GP1` do not use PWM, so there is no
conflict. Changing the pin requires a new ADR.

## Non-blocking sweep

`main.py` never sleeps through the sweep. On entering `STATE_PLAYING` it calls
`servo.start_sweep(now_ms)`; every loop iteration it calls `servo.update(now_ms)`, which
advances at most one step when `ticks_diff` says `SERVO_SWEEP_STEP_INTERVAL_MS` (set in
`main.py`, default 60 ms) have passed. While playing the loop
sleeps `PLAYING_SLEEP_DURATION_MS = 20`; while idle it sleeps `SLEEP_DURATION_MS = 300`.

Do not replace this with a loop of `move_to_angle` + long `sleep_ms`: it would block the
playback timer and the FSM.

## Quiet rest (no buzz)

Buzzing comes from holding torque with constant pulses, often while stalled or fighting a
load. The idle strategy is:

1. On leaving `STATE_PLAYING`, `servo.rest(now_ms)` writes 90° and keeps the pulses.
2. `servo.update(now_ms)` waits `REST_SETTLE_MS` (500 ms) so the servo physically reaches
   90°.
3. The PWM is deinitialized (`pwm.deinit()`), so no pulses and no holding torque remain.

While detached the servo is unpowered at the horn: it must be mechanically balanced at 90°
so it stays centered. The same rest procedure runs at boot.

## Debug checklist

- [ ] `GP16` goes to the servo signal, not to `GP14`/`GP15`.
- [ ] Servo `GND` common with the Pico.
- [ ] 5V present on the servo `VCC`; separate supply if the Pico resets.
- [ ] At boot the horn moves to 90° then goes quiet.
- [ ] During the song it sweeps left then right without blocking playback.
- [ ] After the song it returns to 90° and stays silent.

See also: ADR-009, `lib/servo.py`, `docs/STACK.md`, `pico-hardware-wiring` skill.
