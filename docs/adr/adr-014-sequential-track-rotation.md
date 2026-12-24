# ADR-014 — Sequential track rotation

- **Status**: Accepted
- **Date**: 2026-12-24

## Context

The random selection in ADR-012 and the repeat prevention in ADR-013 are replaced by a
deterministic rotation. The firmware must play tracks 1, 2 and 3 in order, then restart
from 1, remembering the last track only while the Pico is running.

## Decision

- `main()` stores `last_song` in RAM, initially `None`.
- The first detection selects `MP3_MIN_SONG = 1`.
- Each later detection increments `last_song`; values above `MP3_MAX_SONG = 3` wrap to
  `MP3_MIN_SONG`.
- `last_song` is updated when playback starts, producing the sequence
  `1 → 2 → 3 → 1 → 2 → 3`.
- The `random` module is no longer used.

## Consequences

- Playback order is deterministic and consecutive tracks differ.
- After a reboot or power loss, `last_song` is lost and the sequence restarts from 1.
- No flash writes or additional dependencies are required.
- Changing the track bounds requires updating the constants and this ADR.

## References

- `main.py`
- Supersedes ADR-012 and ADR-013
- `yx5300-audio` skill
