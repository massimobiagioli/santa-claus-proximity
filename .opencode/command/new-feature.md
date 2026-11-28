---
description: Create docs/features/feat-<short-desc>.md with a feature description and a sequential checklist work plan from a natural-language description.
agent: build
---

Create a feature document from this natural-language description:

$ARGUMENTS

Steps:

1. Read `AGENTS.md`, `docs/CONSTITUTION.md`, `docs/PRINCIPLES.md`, `docs/STACK.md` and
   `docs/adr/index.md` to align with the existing rules and decisions.
2. Derive a short kebab-case slug (`<short-desc>`) from the description: lowercase,
   ASCII, hyphen-separated, at most ~5 words.
3. Create `docs/features/feat-<short-desc>.md` (create `docs/features/` if missing).
   Write it in English using this structure:

   ```markdown
   # Feature: <title>

   - **Status**: Planned
   - **Created**: <YYYY-MM-DD>
   - **Slug**: <short-desc>

   ## Description

   What the feature does and why it is needed.

   ## Acceptance criteria

   - [ ] Observable, verifiable outcomes.

   ## Work plan

   - [ ] Sequential, actionable tasks, each small enough to complete and verify.
   ```

4. The work plan MUST include, where applicable, tasks to:
   - update `docs/`, `README.md` or `AGENTS.md`;
   - write/update an ADR and `docs/adr/index.md` if a pin, threshold, protocol, file
     layout or dependency changes;
   - add or update a skill under `.opencode/skills/` if the feature needs new project
     knowledge;
   - deploy and verify on real hardware (skill `pico-deploy`).

5. Do NOT implement code in this step.
6. Report the created file path and a one-line summary.
