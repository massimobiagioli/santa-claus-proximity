# AGENTS.md — Agent instructions

## What this project is

`santa-claus-proximity` is a **MicroPython** firmware for the **Raspberry Pi Pico (RP2040)**.
An **HC-SR04** ultrasonic sensor measures distance; when a person comes under the
threshold (`DISTANCE_THRESHOLD_CM = 10`) the firmware plays an MP3 track through the
**YX5300** module connected on **UART0**, and an **SG90-class servo** on `GP16` sweeps
slowly during playback. It is a Christmas decoration: anyone who gets close hears
tracks in sequential rotation (`001` → `002` → `003` → `001`) and sees Santa move.

The core of the firmware is a **finite state machine**: `STATE_IDLE -> STATE_DETECTED ->
STATE_PLAYING -> STATE_IDLE` (`main.py`).

## Before touching anything

Read, in order:

1. [`docs/CONSTITUTION.md`](docs/CONSTITUTION.md) — non-negotiable rules.
2. [`docs/PRINCIPLES.md`](docs/PRINCIPLES.md) — development principles adopted.
3. [`docs/STACK.md`](docs/STACK.md) — technology stack and hardware constraints.
4. [`docs/adr/index.md`](docs/adr/index.md) — architecture decision records (ADR) index.

## Quick rules

- **No architectural decisions on a whim**: pins, thresholds, protocols, SD format and
  file layout are already fixed by an ADR. Changing them requires a **new ADR** and an
  update to `docs/adr/index.md`.
- **No new dependencies** without justifying them in an ADR: the target is a
  microcontroller with little RAM and no network.
- **MicroPython code**, repo style: `UPPER_CASE` constants at the top of the file,
  explicit state, small modules. No comments unless explicitly requested.
- **Always verify on real hardware** (there is no CI). Use the skills below.
- **Never commit** without an explicit request from the user.
- If a file is moved or renamed, update the references in this file and in the other
  documents.
- **All documentation must be written in English** (AGENTS.md, `docs/`, skills, ADRs).
  Code identifiers stay in English as well; user-facing log strings may stay as they are.

## Repository layout

```
main.py              # entrypoint: setup, FSM, autostart on boot
lib/hcsr04.py        # HC-SR04 driver (ultrasonic)
lib/uart_mp3.py      # YX5300 command driver over UART
lib/servo.py         # PWM servo driver (sweep during playback, quiet rest)
mp3/001jbl.mp3       # sample audio track 001
mp3/002its.mp3       # sample audio track 002
mp3/003let.mp3       # sample audio track 003
README.md            # wiring diagram and links
docs/                # constitution, stack, principles, ADRs, features
docs/playbooks/      # printable playbooks (Markdown source + generated PDF/SVG)
tools/               # host-side documentation tools (PDF + SVG builders)
.opencode/skills/    # project skills for the agent
```

## Typical workflow

1. Read the relevant ADR in `docs/adr/index.md`.
2. Edit `main.py` or `lib/`.
3. If a decision changes, write `docs/adr/adr-<nnn>.md` and update the index
   (`adr-authoring` skill).
4. Deploy to the Pico and verify on the serial monitor (`pico-deploy` skill).
5. For playbooks, edit the Markdown and rebuild the PDF with the tools below.
6. Report what you changed and how you verified it.

## Documentation builds

- **Always** generate a PDF from Markdown with `node tools/md2pdf.mjs <input.md> <output.pdf>`.
  Never edit a generated PDF by hand.
- **Always** rebuild the breadboard illustrations with
  `node tools/build-playbook-svgs.mjs`. Never hand-edit files under
  `docs/playbooks/img/`.
- Install the host dependencies once with `(cd tools && npm install)`. The packages are
  host-only: they do not run on the Pico and are not firmware dependencies.
- Mermaid code blocks are supported by `md2pdf`, but playbook wiring diagrams must use
  the realistic SVG illustrations, not flowcharts or mind maps.
- `docs/playbooks/` contains user-facing playbooks and may be in Italian when explicitly
  requested; the rest of `docs/` stays in English.

## Project skills

Load the relevant skill before acting on the corresponding area.

| Skill | When to use it |
| --- | --- |
| `pico-micropython-dev` | Writing/debugging MicroPython code for RP2040: pins, UART, timing, memory, FSM. |
| `pico-deploy` | Copying files to the Pico, resetting, opening the serial REPL/monitor, verifying. |
| `pico-hardware-wiring` | Wiring the HC-SR04 and YX5300, voltage levels, pin protection. |
| `yx5300-audio` | YX5300 serial protocol, commands, folder/track layout on the SD card. |
| `servo-motion` | Servo wiring on `GP16`, PWM parameters, non-blocking sweep, quiet rest. |
| `adr-authoring` | Creating or updating an ADR and its index. |

## Definition of Done

- [ ] The code runs on a real Pico with no exceptions on the serial monitor.
- [ ] The FSM stays consistent (no stuck state, returns to `STATE_IDLE`).
- [ ] Any new decisions are recorded in an ADR and in the index.
- [ ] Documentation and skill references in `AGENTS.md` are still valid.
- [ ] No secrets, no undeclared dependencies, no temporary files.
