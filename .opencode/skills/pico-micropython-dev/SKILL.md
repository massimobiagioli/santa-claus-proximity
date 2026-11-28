---
name: pico-micropython-dev
description: Use when writing, reviewing or debugging MicroPython code for the Raspberry Pi Pico (RP2040) in this repo — FSM, machine.Pin, UART, time_pulse_us, ticks_ms, RAM/GC limits, main.py and lib/ drivers. Trigger on edits to main.py, lib/hcsr04.py, lib/uart_mp3.py or any Pico MicroPython logic.
---

# MicroPython development for Raspberry Pi Pico

Apply these rules when writing or changing code in `main.py` or `lib/`.

## Repository style

- Global `UPPER_CASE` constants at the top of the file (`DISTANCE_THRESHOLD_CM`, `SONAR_TRIGGER_PIN`, ...).
- No comments in the code unless explicitly requested.
- Small modules with a single responsibility; drivers do not import `main`.
- Explicit state with state constants (`STATE_IDLE`, `STATE_DETECTED`, `STATE_PLAYING`).

## FSM pattern

```
while True:
    if state == STATE_IDLE: ...
    elif state == STATE_PLAYING: ...
    time.sleep_ms(SLEEP_DURATION_MS)
```

- One transition per iteration, state always initialized before the loop.
- Time is measured with `time.ticks_ms()` + `time.ticks_diff()`, never with long sleeps.
- Every state must be able to return to `STATE_IDLE`.

## Timing and input

- `machine.time_pulse_us(pin, 1, timeout)` returns a negative value on timeout: always
  handle it (the HC-SR04 driver converts it to the maximum distance).
- After a trigger pulse, respect the required microseconds (`sleep_us`).
- Do not busy-wait in the main loop: use `time.sleep_ms`.

## UART

- UART0 is configured once: `UART(0, 9600, tx=Pin(0), rx=Pin(1))`.
- Send `bytearray.fromhex(...)` without spaces; do not concatenate strings in the loop if
  you can precompute the frames.
- Do not assume the audio module state: send `reset`/`set_volume` at startup.

## Memory and robustness

- Avoid large or recurring allocations in the loop; reuse constants.
- Catch `OSError` at the program boundary and recover (see ADR-006).
- Do not introduce dependencies that are not already in the repo; no network available.

## Verification

1. Check that the file loads with no `SyntaxError` at the REPL.
2. Test the real FSM: approach → `DETECTED` → `PLAYING` → back to `IDLE`.
3. Watch the serial monitor for exceptions and timeout warnings.

See also: `docs/PRINCIPLES.md`, `docs/STACK.md`, ADR-004.
