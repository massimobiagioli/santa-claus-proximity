# ADR-004 — State machine and 30 s playback window

- **Status**: Accepted
- **Date**: 2025-10-12

## Context

The behavior has three distinct moments: waiting, detection and playback. We need clear,
non-blocking logic that always brings the system back to waiting.

## Decision

Model the firmware as an **FSM** with states:

- `STATE_IDLE`: reads the distance; under threshold moves to `STATE_DETECTED`.
- `STATE_DETECTED`: starts the track, records `ticks_ms()` and moves to `STATE_PLAYING`.
- `STATE_PLAYING`: waits `PLAYBACK_DURATION_MS = 30000`; on expiry calls
  `stop_play()` and returns to `STATE_IDLE`.

The loop sleeps `SLEEP_DURATION_MS = 300` between iterations. Elapsed time is computed
with `time.ticks_diff`, not with long `sleep` calls.

## Consequences

- Explicit state and readable transitions; no scattered boolean flags.
- The track plays for at most 30 s per detection, then returns to waiting.
- The 300 ms polling introduces a negligible delay for the intended use.
- Any new states must be documented here or in a new ADR.

## References

- `main.py`
