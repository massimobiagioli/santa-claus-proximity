---
name: yx5300-audio
description: Use when working with the YX5300 serial MP3 module — command frames (7E FF 06 ... EF), play/stop/volume commands, folder and track selection, or the SD card audio layout. Trigger on "YX5300", "MP3 module", "UART audio", "play_with_folder_and_filename", "set_volume", "stop_play", "folder 01", "track does not start".
---

# YX5300 audio protocol

The YX5300 receives binary commands over UART (9600 baud) and plays MP3 files from an SD
card. In the repo the commands are wrapped in `lib/uart_mp3.py`.

## Frame format

```
7E FF 06 <CMD> <feedback> <param1> <param2> EF
```

- `7E` start, `FF` version, `06` length, `EF` end.
- `<feedback>` = `00` (no return) or `01` (status return).
- `<param1>`, `<param2>` depend on the command.

Frames are built as hex strings and sent with
`bytearray.fromhex(cmd.replace(" ", ""))`.

## Commands used in the project

| Command | Code | Parameters | Function |
| --- | --- | --- | --- |
| Next | `0x01` | — | `next_song()` |
| Previous | `0x02` | — | `prev_song()` |
| Play index | `0x03` | `00 <track>` | `play_with_index()` |
| Volume up | `0x04` | — | `volume_up()` |
| Set volume | `0x06` | `00 <0–30>` | `set_volume()` |
| Set storage | `0x09` | `00 02` (SD) | `set_storage_device()` |
| Sleep / Wake | `0x0A` / `0x0B` | — | `sleep_mode()` / `wake_up()` |
| Reset | `0x0C` | — | `reset()` |
| Play | `0x0D` | — | `play()` |
| Pause | `0x0E` | — | `pause()` |
| Folder + track | `0x0F` | `<folder> <track>` | `play_with_folder_and_filename()` |
| Stop | `0x16` | — | `stop_play()` |
| Folder cycle | `0x17` | `00 <folder>` | `cycle_play_with_folder_name()` |
| Shuffle | `0x18` | — | `shuffle_play()` |
| Single cycle | `0x19` | — | `set_single_cycle_play()` |

## SD card structure (ADR-007, ADR-014)

- Folders numbered with two digits: `01` … `99`.
- Tracks with a name starting with three digits: `001`, `002`, ... e.g. `001jbl.mp3`.
- `MP3_FOLDER = 1`, `MP3_MIN_SONG = 1`, `MP3_MAX_SONG = 3` → tracks `001` through `003`
  in folder `01`.

Command `0x0F` selects folder and track; the track number corresponds to the leading
three digits of the file.

## Typical startup sequence

```
reset()          # 0x0C
set_volume(15)   # 0x06, volume 0–30
```

On playback: select the next `song` in the sequential rotation defined in ADR-014, then
call `play_with_folder_and_filename(MP3_FOLDER, song)`; on stop: `stop_play()`.

## Debug

| Symptom | Check |
| --- | --- |
| No sound | 5V power, SD card inserted, TX/RX crossed |
| Command ignored | 9600 baud, exact frame (`EF` at the end, spaces removed) |
| Wrong track | file name does not start with the expected 3 digits |
| Distorted/absent sound | volume too low, not a valid MP3 file |

## Rules

- Do not invent new commands without an ADR.
- Keep frames as readable hex strings in the style of the file.
- After playback, always send `stop_play()` to return to a known state.

See also: ADR-003, ADR-007, ADR-014, `lib/uart_mp3.py`.
