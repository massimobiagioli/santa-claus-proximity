# ADR-010 — Host-side documentation toolchain

- **Status**: Accepted
- **Date**: 2026-11-28

## Context

The project needs printable, illustrated playbooks for a young audience. Mermaid alone
cannot show a realistic breadboard, so the playbook combines Markdown text with custom
SVG illustrations of the Pico, breadboard, components and wires.

Building a PDF from Markdown with diagrams requires host tooling. These tools must not
change the firmware, the runtime dependencies or the memory footprint of the Pico.

## Decision

- Keep the documentation tools in `tools/`; they are **host-only**.
- `tools/md2pdf.mjs` converts Markdown to PDF. It renders Mermaid blocks (for documents
  that use them), inlines local images as data URIs, and prints the HTML with
  `puppeteer-core` driving an installed Google Chrome.
- `tools/build-playbook-svgs.mjs` generates the breadboard, Pico and component
  illustrations into `docs/playbooks/img/`.
- Host dependencies are `markdown-it`, `mermaid` and `puppeteer-core`, installed with
  `npm install` inside `tools/`.
- `tools/node_modules/` is generated and is not part of the repository.
- PDFs and generated SVGs must not be edited by hand: edit the Markdown or the SVG
  generator and rebuild.

## Consequences

- The playbook is reproducible from source (Markdown + generated SVG).
- The host needs Node.js and Google Chrome; `CHROME_PATH` can point to a different
  Chrome/Chromium binary.
- No package is deployed to the Pico and no firmware dependency is added.
- CI remains hardware-in-the-loop; the documentation build is a local developer step.

## References

- `tools/md2pdf.mjs`
- `tools/build-playbook-svgs.mjs`
- `tools/README.md`
- `docs/playbooks/SCHEMATICS_it.md`
- `AGENTS.md`
