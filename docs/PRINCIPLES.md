# Development principles

Principles applied in the project, derived from the existing code and the ADRs.

## KISS — Keep It Simple

One orchestration file (`main.py`) and small drivers in `lib/`. If a solution needs more
concepts than the problem presents, it is too complex.

## Explicit state machine

The behavior is an FSM with named states (`STATE_IDLE`, `STATE_DETECTED`,
`STATE_PLAYING`). Each state does one thing and transitions are readable. No scattered
boolean flags.

## Constants at the top, no magic numbers

Thresholds, pins, durations and volumes are `UPPER_CASE` constants at the top of the
file. Changing a parameter is a one-spot operation.

## Driver / application separation

The drivers (`hcsr04`, `uart_mp3`) expose simple functions and do not know the
application logic. `main.py` composes the drivers; the drivers do not import `main`.

## Non-blocking time

The loop sleeps (`SLEEP_DURATION_MS`) instead of busy-waiting. Measurements have
timeouts. Playback duration is handled with `ticks_ms`/`ticks_diff`, not long `sleep`
calls. The servo sweep also advances one step per `ticks_ms` check (ADR-009); the loop
only uses a shorter sleep while playing to keep the movement smooth.

## Quiet rest

Outputs that can vibrate or draw holding current are turned off when inactive: after the
sweep the servo is centered, allowed to settle, then its PWM is deinitialized so idle is
silent (ADR-009).

## Fail-safe and recovery

Errors (`OSError`, sensor timeouts) are logged and, if not recoverable, lead to a
controlled `machine.reset()`. The system always returns to a known state.

## Audio idempotence

Before playing, the module is reset and the volume is set. The previous YX5300 state is
never assumed.

## Documentation next to the code

Every relevant decision is an ADR. README and `docs/` stay aligned with the firmware.

## Field verification

Every change is tested on hardware: trigger distance, track start, stop after
`PLAYBACK_DURATION_MS`, return to idle and no exceptions on the monitor.
