# ADR-011 — Slower servo sweep

- **Status**: Accepted
- **Date**: 2026-12-06

## Context

ADR-009 set the sweep to 1° per step, one step every 40 ms (~25°/s). On real hardware the
motion looks hurried for a decoration that should move gently while the song plays. The
fixed step interval is the only sweep parameter that needs to change; the geometry (45°–
135°, 1° step, 90° rest) and the non-blocking driver stay as they are.

## Decision

- The step interval is a tunable **constant in `main.py`**:
  `SERVO_SWEEP_STEP_INTERVAL_MS = 60`, passed to `Servo(SERVO_SIGNAL_PIN, ...)`.
- `Servo.__init__` accepts `sweep_step_interval_ms`; the driver default in `lib/servo.py`
  stays `SWEEP_STEP_INTERVAL_MS = 80` for callers that do not override it.
- Keep `SWEEP_STEP_DEG = 1`, `SWEEP_MIN_ANGLE_DEG = 45`, `SWEEP_MAX_ANGLE_DEG = 135`
  and `REST_ANGLE_DEG = 90` unchanged.
- The sweep is still non-blocking: `Servo.update` advances at most one step when
  `ticks_diff(now_ms, last_step_ms) >= sweep_step_interval_ms`.
- The rest procedure is unchanged (ADR-009): on leaving `STATE_PLAYING` or while idle the
  servo is driven back to 90°, held for `REST_SETTLE_MS = 500` ms, then the PWM is
  deinitialized so it stops and draws no holding current.

## Consequences

- At the default `60` ms the horn travels 90° in about 5.4 s: slower than the original
  40 ms, slightly faster than the first 80 ms value of this ADR.
- Speed is tuned from `main.py` only, without touching the driver.
- No change to the FSM, the playback window or the idle CPU cost: the playing loop still
  sleeps `PLAYING_SLEEP_DURATION_MS = 20` ms and each update advances at most one step.

## References

- `lib/servo.py`
- `main.py`
- ADR-004 (playback window), ADR-009 (servo sweep motion, whose timing this amends)
- `servo-motion` skill
