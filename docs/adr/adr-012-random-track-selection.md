# ADR-012 — Random track selection

- **Status**: Superseded by ADR-014
- **Date**: 2026-12-24

## Context

ADR-007 fixed playback to track 1. The decoration must instead play one of three tracks
at each detection, using the YX5300 folder and filename convention without adding new
hardware or dependencies.

## Decision

- On each detection, `main.py` selects `song` with MicroPython's `random` module, using
  the range below and the repeat prevention defined in ADR-013.
- `MP3_MIN_SONG = 1` and `MP3_MAX_SONG = 3`; both bounds are inclusive.
- Playback uses `play_with_folder_and_filename(MP3_FOLDER, song)` with `MP3_FOLDER = 1`
  and the existing YX5300 command `0F`.
- Consecutive repeat prevention is defined in ADR-013.
- The folder and filename conventions in ADR-007 remain unchanged.

## Consequences

- Folder `01` on the SD card must contain tracks numbered `001`, `002` and `003`
  (currently `001jbl.mp3`, `002its.mp3` and `003let.mp3`).
- Any of the three tracks can play at each detection, subject to ADR-013; a missing
  selected file results in no audio.
- Changing the selection range requires updating the constants, the SD card contents and
  this ADR.
- MicroPython's built-in `random` module adds no external dependency.

## References

- `main.py`
- ADR-007
- ADR-013
- `yx5300-audio` skill
