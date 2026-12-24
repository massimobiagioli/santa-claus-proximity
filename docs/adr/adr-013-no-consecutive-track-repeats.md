# ADR-013 — No consecutive track repeats

- **Status**: Superseded by ADR-014
- **Date**: 2026-12-24

## Context

ADR-012 allowed the same track to play twice in a row. Consecutive detections must
instead always select different tracks while preserving random selection.

## Decision

- `main()` stores `previous_song`, initially `None`, for the duration of the run.
- The first detection selects from the full inclusive range defined in ADR-012.
- Later detections draw from `MP3_MIN_SONG` through `MP3_MAX_SONG - 1`; if the drawn
  value is greater than or equal to `previous_song`, it is incremented by one.
- This maps the draw to every track except the previous one, without a retry loop.
- The configured range must contain at least two tracks.

## Consequences

- Two consecutive detections never play the same track during the same run.
- After the first detection, selection is uniform among the eligible tracks.
- `previous_song` is volatile and resets when the Pico reboots.
- Changing the range must preserve at least two tracks and update ADR-012 and this ADR.

## References

- `main.py`
- ADR-012
- `yx5300-audio` skill
