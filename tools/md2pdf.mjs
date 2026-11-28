#!/usr/bin/env node
import fs from "node:fs/promises";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import MarkdownIt from "markdown-it";
import puppeteer from "puppeteer-core";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const [input, output] = process.argv.slice(2);

if (!input || !output) {
  console.error("Uso: node tools/md2pdf.mjs <input.md> <output.pdf>");
  process.exit(1);
}

const chromePath = process.env.CHROME_PATH || DEFAULT_CHROME;

const markdown = await fs.readFile(input, "utf8");
const mermaidBundle = await fs.readFile(
  path.join(HERE, "node_modules/mermaid/dist/mermaid.min.js"),
  "utf8",
);

const withDiagrams = markdown.replace(
  /```mermaid[ \t]*\r?\n([\s\S]*?)```/g,
  (_, code) => `\n<div class="mermaid">\n${code.trim()}\n</div>\n`,
);

const md = new MarkdownIt({ html: true, linkify: false, typographer: false });

const css = `
  :root {
    --green: #1b7f3a;
    --red: #c62828;
    --blue: #1565c0;
    --ink: #222;
    --muted: #666;
  }
  @page {
    size: A4;
    margin: 14mm 13mm 16mm 13mm;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    color: var(--ink);
    font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
    font-size: 11.5pt;
    line-height: 1.45;
  }
  h1 {
    font-size: 23pt;
    color: var(--green);
    border-bottom: 4px solid var(--red);
    padding-bottom: 6px;
    margin: 0 0 12px 0;
  }
  h2 {
    font-size: 17pt;
    color: var(--blue);
    border-left: 6px solid var(--green);
    padding-left: 9px;
    margin: 18px 0 8px 0;
  }
  h3 {
    font-size: 13.5pt;
    color: var(--red);
    margin: 14px 0 6px 0;
  }
  p { margin: 6px 0; }
  ul, ol { margin: 6px 0 6px 22px; padding: 0; }
  li { margin: 4px 0; }
  ol {
    list-style: none;
    counter-reset: step;
    margin-left: 0;
    padding-left: 0;
  }
  ol > li {
    counter-increment: step;
    position: relative;
    padding-left: 38px;
    margin: 12px 0;
    page-break-inside: avoid;
  }
  ol > li::before {
    content: counter(step);
    position: absolute;
    left: 0;
    top: 0;
    width: 28px;
    height: 28px;
    line-height: 28px;
    border-radius: 50%;
    background: var(--green);
    color: #fff;
    text-align: center;
    font-weight: 700;
  }
  ol > li > ul { margin-top: 4px; }
  table {
    border-collapse: collapse;
    width: 100%;
    margin: 10px 0;
    font-size: 10.5pt;
  }
  th { background: #e8f5e9; text-align: left; }
  th, td { border: 1px solid #b8b8b8; padding: 5px 7px; vertical-align: top; }
  code {
    background: #f1f1f1;
    border-radius: 4px;
    padding: 1px 5px;
    font-family: Menlo, Consolas, monospace;
    font-size: 94%;
  }
  pre {
    background: #1f2328;
    color: #f6f8fa;
    border-radius: 8px;
    padding: 10px 12px;
    font-size: 9.5pt;
    line-height: 1.35;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    page-break-inside: avoid;
  }
  pre code { background: none; color: inherit; padding: 0; }
  .figure {
    margin: 12px 0;
    text-align: center;
    page-break-inside: avoid;
  }
  .figure img {
    display: block;
    width: 100%;
    max-width: 100%;
    height: auto;
    margin: 0 auto;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    background: #fff;
  }
  .figure .caption {
    font-size: 10pt;
    color: #555;
    margin-top: 5px;
  }
  img {
    max-width: 100%;
    height: auto;
  }
  .mermaid {
    text-align: center;
    margin: 12px 0;
    page-break-inside: avoid;
  }
  .mermaid svg {
    max-width: 100%;
    height: auto;
  }
  .page-break { page-break-after: always; }
  .cover {
    min-height: 245mm;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    page-break-after: always;
  }
  .cover h1 {
    border: none;
    font-size: 34pt;
    margin: 0 0 10px 0;
    color: var(--green);
  }
  .cover .subtitle {
    font-size: 18pt;
    color: var(--blue);
    margin: 4px 0;
  }
  .cover .note {
    font-size: 12pt;
    color: var(--muted);
    margin-top: 26px;
  }
  .cover .badge {
    margin-top: 30px;
    border: 5px solid var(--red);
    border-radius: 18px;
    padding: 14px 26px;
    font-size: 20pt;
    font-weight: 700;
    color: var(--red);
  }
  .box {
    border: 3px solid var(--blue);
    border-radius: 12px;
    background: #f5f9ff;
    padding: 10px 14px;
    margin: 10px 0;
    page-break-inside: avoid;
  }
  .box h3 { margin-top: 0; }
  .warn { border-color: var(--red); background: #fff5f5; }
  .tip { border-color: var(--green); background: #f1fbf3; }
  .step {
    border-left: 8px solid var(--green);
    background: #fafafa;
    padding: 8px 12px;
    margin: 10px 0;
    page-break-inside: avoid;
  }
  .step .num {
    display: inline-block;
    background: var(--green);
    color: #fff;
    border-radius: 50%;
    width: 26px;
    height: 26px;
    line-height: 26px;
    text-align: center;
    font-weight: 700;
    margin-right: 8px;
  }
  .big { font-size: 15pt; }
  .center { text-align: center; }
  .small { font-size: 9.5pt; color: var(--muted); }
  .pin { font-weight: 700; color: var(--blue); }
  .wire-red { color: var(--red); font-weight: 700; }
  .wire-blue { color: var(--blue); font-weight: 700; }
  .wire-orange { color: #e65100; font-weight: 700; }
`;

function inlineImages(rendered, baseDir) {
  return rendered.replace(
    /(<img\b[^>]*\bsrc=)(["'])([^"']+)\2/gi,
    (match, prefix, quote, src) => {
      if (/^(data:|https?:|#)/i.test(src)) return match;
      const file = path.resolve(baseDir, src);
      const ext = path.extname(file).toLowerCase();
      const mime =
        ext === ".svg" ? "image/svg+xml" :
        ext === ".png" ? "image/png" :
        ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" :
        ext === ".gif" ? "image/gif" : null;
      if (!mime) return match;
      const data = readFileSync(file).toString("base64");
      return `${prefix}${quote}data:${mime};base64,${data}${quote}`;
    },
  );
}

const inputDir = path.dirname(path.resolve(input));
const body = inlineImages(md.render(withDiagrams), inputDir);

const html = `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <title>${path.basename(input, path.extname(input))}</title>
  <style>${css}</style>
</head>
<body>
${body}
</body>
</html>`;

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"],
});

try {
  const page = await browser.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") console.error("Chrome:", msg.text());
  });
  page.on("pageerror", (err) => console.error("Chrome page error:", err.message));

  await page.setContent(html, { waitUntil: "load" });
  await page.addScriptTag({ content: mermaidBundle });
  await page.evaluate(async () => {
    mermaid.initialize({
      startOnLoad: false,
      theme: "base",
      securityLevel: "loose",
      themeVariables: {
        primaryColor: "#e8f5e9",
        primaryTextColor: "#1b1b1b",
        primaryBorderColor: "#1b7f3a",
        lineColor: "#1565c0",
        secondaryColor: "#fff3e0",
        tertiaryColor: "#f5f9ff",
        fontFamily: "-apple-system, Segoe UI, Helvetica, Arial, sans-serif",
      },
      flowchart: { htmlLabels: false, useMaxWidth: true, curve: "basis" },
    });
    try {
      await mermaid.run({ querySelector: ".mermaid" });
    } catch (error) {
      window.__mermaidError = String(error);
    }
    window.__mermaidDone = true;
  });

  await page.waitForFunction("window.__mermaidDone === true", { timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);

  const mermaidError = await page.evaluate(() => window.__mermaidError || null);
  if (mermaidError) throw new Error(`Errore Mermaid: ${mermaidError}`);

  await fs.mkdir(path.dirname(output), { recursive: true });
  await page.pdf({
    path: output,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });

  console.log(`PDF creato: ${output}`);
} finally {
  await browser.close();
}
