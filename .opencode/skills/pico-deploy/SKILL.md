---
name: pico-deploy
description: Use when copying files to the Raspberry Pi Pico, resetting it, flashing MicroPython, opening the serial REPL/monitor, or verifying the firmware on real hardware. Trigger on "deploy", "flash", "mpremote", "load onto the Pico", "serial monitor", "REPL", "main.py does not start".
---

# Deploy and verify on the Raspberry Pi Pico

Verification happens **only on real hardware**: there is no CI. Follow these steps.

## Prerequisites

- Pico connected via USB, MicroPython already installed (official `.uf2` file if you need
  to reflash: hold BOOTSEL, connect, drag the `.uf2` onto the `RPI-RP2` drive).
- `mpremote` installed on the host (`pip install mpremote`) or Thonny.

## Find the port

```sh
mpremote connect list
# macOS: /dev/tty.usbmodem*
# Linux: /dev/ttyACM0
```

## Copy the files to the device

`main.py` goes at the root (it runs on boot); drivers go in `lib/`.

```sh
mpremote connect auto fs cp main.py :main.py
mpremote connect auto fs cp lib/hcsr04.py :lib/hcsr04.py
mpremote connect auto fs cp lib/uart_mp3.py :lib/uart_mp3.py
mpremote connect auto fs cp lib/servo.py :lib/servo.py
```

If `:lib` does not exist, create it:

```sh
mpremote connect auto fs mkdir :lib
```

Check what is on the device:

```sh
mpremote connect auto fs ls
mpremote connect auto fs ls :lib
```

## Reset and serial monitor

```sh
mpremote connect auto reset          # soft reset: main.py restarts
mpremote connect auto repl           # interactive REPL (Ctrl-] to exit)
```

On boot expect the banner:

```
***** Oh Oh Oh !!! Santa Claus is Coming to Town !!! *****
```

## Functional test

1. Bring an object within < 10 cm of the sensor.
2. Expect `[Singing track N]`, with N from 1 to 3, and the selected track to start.
3. During playback the servo sweeps slowly left and right (ADR-009).
4. After ~30 s expect `Santa Claus is waiting outside...`, the servo back at 90° and a
   return to idle with no servo buzz.
5. Repeat detection and check the exact sequence `1 → 2 → 3 → 1`.
6. Reboot and check that the sequence restarts from 1.
7. No exception or traceback on the monitor.

## Common issues

| Symptom | Likely cause |
| --- | --- |
| No output at the REPL | `main.py` missing or failing on import |
| Repeated `ERROR: ...` | `OSError` on UART/sensor → check wiring |
| Track does not start | missing/malformed SD card or wrong YX5300 command (`yx5300-audio` skill) |
| Servo does not move | check `GP16`, common `GND` and 5V power (`servo-motion` skill) |
| Servo buzzes at idle | PWM not deinitialized after rest (`servo-motion` skill, ADR-009) |
| Distance always out of range | unprotected `ECHO` or swapped cable (`pico-hardware-wiring` skill) |

## Do not

- Do not copy `docs/`, `.opencode/` or `README.md` to the Pico: the runtime does not need them.
- Do not leave temporary files on flash.
- Do not declare "done" without seeing the behavior on the serial monitor.

See also: ADR-005, `docs/STACK.md`.
