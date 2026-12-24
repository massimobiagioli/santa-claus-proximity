# ADR-007 — SD card folder and track convention

- **Status**: Accepted
- **Date**: 2025-10-12

## Context

The YX5300 locates tracks based on a folder structure and a track number. We need a
stable convention between the repository and the SD card, so that the command in
`main.py` always maps to the right file.

## Decision

- The SD card contains folders numbered with two digits (`01`–`99`).
- Tracks have a name that starts with a three-digit number (`001`, `002`, ...),
  optionally followed by a descriptive name: e.g. `001jbl.mp3`.
- Playback uses `play_with_folder_and_filename(folder, song)` (YX5300 command `0F`),
  with `MP3_FOLDER = 1`; track selection is defined in ADR-014.
- In the repository, sample tracks live in `mp3/` and are copied to the SD card with the
  same folder structure.

## Consequences

- The `(folder=1, song=n)` command maps to the file in `01/` whose name starts with the
  three-digit number `n`.
- Changing the folder or file naming convention requires updating both the SD card and
  this ADR. The track selection range is governed by ADR-014.
- The SD card formatting and file names are part of the contract.

## References

- `main.py`
- `lib/uart_mp3.py`
- ADR-014
- `yx5300-audio` skill
