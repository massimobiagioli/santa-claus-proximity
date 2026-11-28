# Feature: Servo-driven motion while playing

- **Status**: Planned
- **Created**: 2026-11-28
- **Slug**: servo-santa-motion

## Description

Add a small hobby servo (e.g. SG90) to the circuit to animate the Santa Claus figure.
While the firmware is in `STATE_PLAYING`, the servo sweeps slowly from its resting
position towards the left, then slowly back towards the right, for the whole duration of
the song, so the decoration moves in time with the music. When the FSM leaves
`STATE_PLAYING` and returns to `STATE_IDLE`, the servo returns to its initial resting
position (the starting position) and stays there.

While idle the servo must **not** "buzz"/"jitter" (no hold torque chattering): it must
simply stay at the central/resting position quietly. This avoids continuous current draw,
audible noise and unnecessary wear on the servo and the power supply shared with the
YX5300 and the HC-SR04.

The feature does not change the proximity detection logic nor the audio protocol: it only
adds a new output that is driven by the existing FSM.

## Acceptance criteria

- [ ] When a person triggers detection and the track starts, the servo begins moving
      (slow sweep left, then slow sweep right) within one control-loop cycle of entering
      `STATE_PLAYING`.
- [ ] The sweep continues for the entire playback window (`PLAYBACK_DURATION_MS`) without
      blocking the FSM loop (the loop keeps evaluating `ticks_ms`/`ticks_diff`).
- [ ] When the playback window ends, the servo returns to its resting position and stays
      there.
- [ ] While in `STATE_IDLE` the servo emits no audible buzz/jitter and holds the central
      resting position.
- [ ] No exceptions appear on the serial monitor and the FSM still returns to `STATE_IDLE`.
- [ ] Servo signal level is 3.3V-compatible and its power is wired according to the new
      ADR (no 5V signal on Pico GPIOs, shared `GND`).
- [ ] The sweep motion is verified visually on real hardware with the song playing.

## Work plan

- [x] Write a new ADR (`docs/adr/adr-009-servo-sweep-motion.md` or the next free number)
      that fixes: servo pin, power source, resting/sweep PWM parameters (pulse widths in
      µs), sweep timing, and the idle "no buzz" strategy (e.g. detach PWM / stop pulses at
      rest). Add it to `docs/adr/index.md`.
- [x] Update `docs/STACK.md` pinout table and hardware table with the new servo signal pin,
      power and `GND`.
- [x] Update `README.md` wiring section (Italian, matching the existing style) with the
      servo connections.
- [x] Update `AGENTS.md` (project description, repository layout with the new
      `lib/servo.py`) and `docs/PRINCIPLES.md` if a new principle applies (e.g. non-blocking
      sweep).
- [x] Add a CLI-free MicroPython driver `lib/servo.py` exposing a minimal API
      (`move_to_angle`, `sweep_step(now_ms)`, `rest()`), following the constants-at-the-top
      and no-magic-numbers style.
- [x] Update `main.py`: create the servo in the setup, start the non-blocking sweep on
      entering `STATE_PLAYING`, drive the sweep step each loop iteration, and return to
      rest on leaving `STATE_PLAYING`.
- [ ] Verify the "no buzz at idle" strategy on real hardware (listen and observe current
      draw) and adjust the ADR parameters if needed.
- [x] Add or update a project skill under `.opencode/skills/` (e.g. a `servo-motion` skill,
      or extend `pico-hardware-wiring`) documenting servo wiring, PWM parameters and the
      idle-buzz constraint.
- [ ] Deploy to the Pico (`pico-deploy` skill): copy `main.py`, `lib/servo.py`, reset and
      watch the serial monitor.
- [ ] Hardware verification: trigger proximity, confirm sweep left/right during the song,
      confirm return to rest, confirm quiet idle, confirm return to `STATE_IDLE`, no
      exceptions.
- [ ] Update the ADR index entry status if the parameters change during verification.

## Verification notes

The code is implemented and passes `python3 -m py_compile`. Hardware verification is
**pending**: `mpremote` is not installed on the host and no Pico serial device is detected.
Run `make flash` and `make logs` with the Pico connected, then complete the remaining
checklist items and set the status to `Done`.
