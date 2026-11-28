# Technology stack

## Hardware

| Component | Role | Notes |
| --- | --- | --- |
| Raspberry Pi Pico (RP2040) | Microcontroller | 3.3V GPIO, **not** 5V-tolerant |
| HC-SR04 | Ultrasonic proximity sensor | Powered at 5V (`VBUS`), range ~2cm–4m |
| YX5300 | Serial MP3 player module with SD | Serial commands at 9600 baud, powered at 5V |
| SG90-class servo | Santa motion while playing | 5V power, 3.3V PWM signal, sweeps in `STATE_PLAYING` (ADR-009) |
| microSD card | MP3 track storage | Mounted in the YX5300 module |

## Software

| Area | Choice |
| --- | --- |
| Language / runtime | **MicroPython** for RP2040 |
| Entrypoint | `main.py`, executed automatically on boot |
| Project libraries | `lib/hcsr04.py`, `lib/uart_mp3.py`, `lib/servo.py` (on `sys.path` as `lib/`) |
| Digital I/O | `machine.Pin`, `machine.time_pulse_us` |
| PWM | `machine.PWM` at 50 Hz for the servo (ADR-009) |
| Serial communication | `machine.UART(0, 9600, tx=Pin(0), rx=Pin(1))` |
| Time | `time.ticks_ms`, `time.ticks_diff`, `time.sleep_ms` |
| Audio | YX5300 binary commands (frame `7E FF 06 ... EF`) |

## Pinout (fixed by the ADRs)

| Signal | Pico |
| --- | --- |
| HC-SR04 `TRIG` | `GP15` |
| HC-SR04 `ECHO` | `GP14` (see ADR-008) |
| YX5300 `RX` | `GP0` (UART0 TX) |
| YX5300 `TX` | `GP1` (UART0 RX) |
| Servo signal | `GP16` (ADR-009) |
| Power | `VBUS` 5V and common `GND` |

## Development tooling (host)

| Tool | Use |
| --- | --- |
| `mpremote` | Copy files, reset, REPL from the terminal |
| Thonny (optional) | Editor + REPL for MicroPython |
| Serial monitor | Verify the status and error `print()` output |
| `tools/md2pdf.mjs` | Host-only Markdown + Mermaid/SVG → PDF builder (ADR-010) |
| `tools/build-playbook-svgs.mjs` | Host-only generator for the breadboard illustrations |
| Node.js + Google Chrome | Host toolchain used by the documentation tools (ADR-010) |

There is no CI pipeline: verification is hardware-in-the-loop.

## Constraints

- Limited RAM and garbage collector: avoid unnecessary allocations in the loop.
- No network: updates only over USB.
- `time_pulse_us` can time out: it must always be handled.
- The YX5300 SD card has a fixed folder/track structure (ADR-007).
- The servo current peaks can brown out `VBUS`: use a separate 5V supply with common `GND`
  if needed (ADR-009).
