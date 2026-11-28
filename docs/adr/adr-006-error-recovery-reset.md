# ADR-006 — Error recovery with a controlled reset

- **Status**: Accepted
- **Date**: 2025-10-12

## Context

The device stays powered for a long time, often unattended (a Christmas decoration). An
unhandled error must not leave it stuck or in an inconsistent audio state.

## Decision

Wrap `main()` in a `try/except OSError` loop. On error:

1. print `ERROR: <message>` on the serial monitor;
2. wait 5 s (`reset()`);
3. run `machine.reset()` to restart from a clean state.

Sensor timeouts, which are recoverable, are only logged as warnings and do not cause a
reset.

## Consequences

- The system always converges to a known state (full reboot).
- A transient error costs a reboot of a few seconds.
- The reset does not hide bugs: the messages remain visible on the serial monitor.
- Errors other than `OSError` are not caught: consider a new ADR if needed.

## References

- `main.py`
