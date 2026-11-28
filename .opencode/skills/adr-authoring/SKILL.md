---
name: adr-authoring
description: Use when creating, updating, superseding or indexing an Architecture Decision Record under docs/adr/ for this project. Trigger on "new ADR", "architectural decision", "change pin/threshold/protocol", "update the ADR index", "adr-<nnn>".
---

# Writing ADRs

Every architectural decision (pins, thresholds, protocols, SD format, layout, error
strategy) must be recorded in an ADR. The code does not contradict an ADR: if needed,
write a new ADR.

## Where and how

- File: `docs/adr/adr-<nnn>-<slug>.md` with `nnn` a three-digit incrementing number.
- Index: `docs/adr/index.md` (the only ADR reference cited in `AGENTS.md`).
- Language: English, concise tone.

## Template

```markdown
# ADR-<nnn> — <Title>

- **Status**: Proposed | Accepted | Deprecated | Superseded by ADR-<nnn>
- **Date**: YYYY-MM-DD

## Context
Why a decision is needed. Hardware/software constraints.

## Decision
What is done, in a verifiable way (pins, values, commands).

## Consequences
Positive effects, costs, risks, what becomes binding.

## References
Files, ADRs and skills involved.
```

## Procedure

1. Read `docs/adr/index.md` and the ADR closest to the area.
2. Assign the next free number.
3. Write the file following the template.
4. Add a row to the table in `docs/adr/index.md`.
5. If the new ADR supersedes an old one, mark the old one `Superseded by ADR-<nnn>`.
6. Update the code and the documents involved in the same change.

## Rules

- Do not delete existing ADRs: mark them `Deprecated`/`Superseded`.
- One ADR = one decision. Do not bundle unrelated choices.
- Titles and file names must stay consistent with the index.
- If a change touches pins or thresholds, the ADR is mandatory, not optional.

See also: `docs/CONSTITUTION.md` (rule 3).
