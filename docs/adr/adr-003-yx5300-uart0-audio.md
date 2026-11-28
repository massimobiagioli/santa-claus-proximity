# ADR-003 — Audio via the YX5300 module on UART0

- **Status**: Accepted
- **Date**: 2025-10-12

## Context

The Pico has no suitable audio output to play an MP3. We need a module that reads tracks
from an SD card and plays them, controlled by the microcontroller.

## Decision

Use a **YX5300** module controlled over **UART0** at **9600 baud** (`tx=GP0`,
`rx=GP1`). Commands are binary frames `7E FF 06 <cmd> <feedback> <hi> <lo> EF`,
wrapped in `lib/uart_mp3.py` (functions `reset`, `set_volume`,
`play_with_folder_and_filename`, `stop_play`, ...).

At startup the firmware runs `uart_mp3.reset()` and `set_volume(MP3_DEFAULT_VOLUME)`
with `MP3_DEFAULT_VOLUME = 15`.

## Consequences

- Playback is delegated to hardware: low load on the Pico.
- The protocol is convenient but fragile: bytes must be built correctly.
- The module requires a 5V supply and an SD card formatted per ADR-007.
- The default volume is 15/30.

## References

- `lib/uart_mp3.py`
- `main.py`
- `yx5300-audio` skill
