---
description: Implement the feature identified by its short description, following docs/features/feat-<short-desc>.md, updating docs/ADRs/skills and verifying on hardware.
agent: build
---

Implement the feature identified by this short description:

$ARGUMENTS

Steps:

1. Locate `docs/features/feat-<short-desc>.md`. If it does not exist, stop and ask the
   user to run `new-feature` first. Do not guess the plan.
2. Read that document plus `AGENTS.md`, `docs/CONSTITUTION.md`, `docs/PRINCIPLES.md`,
   `docs/STACK.md` and `docs/adr/index.md`. Load the relevant skills
   (`pico-micropython-dev`, `pico-deploy`, `pico-hardware-wiring`, `yx5300-audio`,
   `adr-authoring`).
3. Execute the work plan in order. After each completed and verified task, tick it in the
   document (`- [ ]` -> `- [x]`).
4. If the feature requires an architectural decision (pins, thresholds, protocols, SD
   layout, dependencies), create `docs/adr/adr-<nnn>-<slug>.md` and update
   `docs/adr/index.md` (skill `adr-authoring`).
5. Update all documentation affected by the change (`README.md`, `docs/`, `AGENTS.md` and
   its skill references). Documentation must be written in English.
6. If the plan requires new project knowledge, create a new skill at
   `.opencode/skills/<name>/SKILL.md` with `name`/`description` frontmatter and an English
   body, then add it to the skills table in `AGENTS.md`.
7. Verify on real hardware with `make flash` and `make logs` (skill `pico-deploy`):
   no exceptions and a consistent FSM (`IDLE -> DETECTED -> PLAYING -> IDLE`).
8. When every checklist item is complete, set the feature `Status` to `Done`.
9. Do not commit unless explicitly asked. Report what changed and how you verified it.
