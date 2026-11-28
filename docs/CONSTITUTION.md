# Constitution

Non-negotiable rules of the `santa-claus-proximity` project. When in doubt, the rule with
the lower number wins.

## 1. Hardware is the truth

The code is correct only if it runs on a real Raspberry Pi Pico with the sensor and MP3
module connected. No change is considered done without physical verification.

## 2. Simplicity first

The target is a microcontroller with limited RAM and no network. Write the simplest code
that solves the problem: no abstractions, no frameworks, no unnecessary dependencies.

## 3. One decision, one ADR

Every architectural choice (pins, thresholds, protocols, audio format, file layout,
error strategy) lives in an ADR under `docs/adr/` and is listed in `docs/adr/index.md`.
If the code contradicts an ADR, one of the two must be fixed.

## 4. Electrical safety

The Pico runs at 3.3V and its GPIOs are **not 5V-tolerant**. 5V signals (such as the
HC-SR04 `ECHO`) must be handled according to the dedicated ADR. Do not connect anything
new without verifying voltages and currents.

## 5. Fail safely

The firmware must never get stuck in an inconsistent state. Every recoverable error
brings the system back to a known state (controlled reboot) and leaves a trace on the
serial monitor.

## 6. Living documentation

Code and documentation are updated in the same change. A document that describes the
past is a broken document.

## 7. Respect the repository

No secrets, no temporary artifacts, no undeclared files. The repository must stay small
and readable.
