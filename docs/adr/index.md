# ADR index

Register of the architectural decisions of the `santa-claus-proximity` project.
Each decision has a dedicated file; this index is the only ADR reference cited in
`AGENTS.md`.

| ID | Title | Status | Date |
| --- | --- | --- | --- |
| [ADR-001](adr-001-micropython-on-rp2040.md) | MicroPython on Raspberry Pi Pico (RP2040) | Accepted | 2025-10-12 |
| [ADR-002](adr-002-hcsr04-proximity-threshold-10cm.md) | Proximity detection with HC-SR04 and a 10 cm threshold | Accepted | 2025-10-12 |
| [ADR-003](adr-003-yx5300-uart0-audio.md) | Audio via the YX5300 module on UART0 | Accepted | 2025-10-12 |
| [ADR-004](adr-004-fsm-playback-window.md) | State machine and 30 s playback window | Accepted | 2025-10-12 |
| [ADR-005](adr-005-layout-and-autostart.md) | Project layout and autostart with main.py | Accepted | 2025-10-12 |
| [ADR-006](adr-006-error-recovery-reset.md) | Error recovery with a controlled reset | Accepted | 2025-10-12 |
| [ADR-007](adr-007-sd-audio-convention.md) | SD card folder and track convention | Accepted | 2025-10-12 |
| [ADR-008](adr-008-echo-pin-5v-protection.md) | 5V protection on the ECHO pin | Accepted | 2025-10-12 |
| [ADR-009](adr-009-servo-sweep-motion.md) | Servo sweep motion during playback | Accepted | 2026-11-28 |
| [ADR-010](adr-010-docs-pdf-toolchain.md) | Host-side documentation toolchain | Accepted | 2026-11-28 |
| [ADR-011](adr-011-slower-servo-sweep.md) | Slower servo sweep | Accepted | 2026-12-06 |
| [ADR-012](adr-012-random-track-selection.md) | Random track selection | Superseded by ADR-014 | 2026-12-24 |
| [ADR-013](adr-013-no-consecutive-track-repeats.md) | No consecutive track repeats | Superseded by ADR-014 | 2026-12-24 |
| [ADR-014](adr-014-sequential-track-rotation.md) | Sequential track rotation | Accepted | 2026-12-24 |

## Conventions

- File name: `adr-<nnn>-<slug>.md`, with `nnn` a three-digit incrementing number.
- Allowed statuses: `Proposed`, `Accepted`, `Deprecated`, `Superseded by ADR-<nnn>`.
- A superseded decision is not deleted: mark it `Superseded` and add the new one.
- Every new ADR must be added to this table.
