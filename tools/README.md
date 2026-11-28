# Documentation tools

Host-only tools for the project documentation. They never run on the Pico and are not
firmware dependencies.

## Requirements

- Node.js 20 or newer.
- Google Chrome installed at the default macOS path, or a `CHROME_PATH` environment
  variable pointing to a Chrome/Chromium binary.

## Install

```sh
cd tools
npm install
```

`node_modules/` is generated and must not be committed.

## Build a PDF

```sh
node tools/md2pdf.mjs docs/playbooks/SCHEMATICS_it.md docs/playbooks/SCHEMATICS_it.pdf
```

- Mermaid code fences are rendered automatically (useful for other documents).
- Local images are inlined as data URIs, so the PDF is self-contained.
- The playbook wiring images are the generated SVGs, not Mermaid flowcharts.

## Rebuild the breadboard illustrations

```sh
node tools/build-playbook-svgs.mjs
```

This writes the Pico, breadboard and step-by-step wiring SVGs to
`docs/playbooks/img/`. Do not edit those SVGs by hand: edit the generator and rerun it.

## Override Chrome

```sh
CHROME_PATH="/path/to/Chrome" node tools/md2pdf.mjs input.md output.pdf
```
