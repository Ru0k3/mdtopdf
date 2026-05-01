---
name: mdtopdf
description: Convert Markdown files to PDF with the local mdtopdf CLI, including configurable Pandoc options, logos, font files, letterhead spacing, and troubleshooting for PDF generation.
---

# mdtopdf Skill

Use this skill when an AI agent needs to generate a PDF from Markdown using the
local `mdtopdf` repository.

## When To Use

- Convert one or more Markdown files to a PDF.
- Regenerate a PDF after editing Markdown.
- Add a project-specific logo, font, page spacing, or LaTeX header include.
- Diagnose Pandoc, LaTeX, font, or layout issues in a Markdown-to-PDF workflow.

## Requirements

- Run commands from the `mdtopdf` repository root, or call `node /path/to/mdtopdf/src/cli.js`.
- `pandoc` must be available on `PATH`.
- A PDF engine such as `xelatex` must be available on `PATH`.
- Use `node src/cli.js --check` before debugging conversion failures.

## Basic Commands

Convert one file and infer the output path:

```bash
node src/cli.js docs/input.md
```

Convert one file to an explicit output path:

```bash
node src/cli.js docs/input.md -o out/input.pdf
```

Combine multiple Markdown files:

```bash
node src/cli.js docs/01.md docs/02.md -o out/document.pdf
```

Print the Pandoc command without generating a PDF:

```bash
node src/cli.js docs/input.md --dry-run
```

## Logo / Letterhead

Do not hardcode branding in `src/`. Pass logos through config or CLI flags.

```bash
node src/cli.js docs/input.md \
  -o out/input.pdf \
  --preset letterhead \
  --logo assets/logo.png \
  --logo-all-pages \
  --logo-height 1.2cm \
  --headheight 44pt \
  --headsep 20pt
```

If the logo overlaps document text, increase `--headheight` or `--headsep`.

## Fonts

Use installed fonts by name:

```bash
node src/cli.js docs/input.md --font "Noto Serif" --mono "Menlo"
```

Use portable font files:

```bash
node src/cli.js docs/input.md \
  --font-family DocumentFont \
  --font-dir fonts \
  --font-regular NotoSerif-Regular.ttf \
  --font-bold NotoSerif-Bold.ttf \
  --font-italic NotoSerif-Italic.ttf \
  --font-bold-italic NotoSerif-BoldItalic.ttf
```

Prefer font files for reproducible output across machines.

## Config Files

Use `--config` for repeatable project settings. CLI flags override config values.
Paths inside config files are resolved relative to the config file.

```bash
node src/cli.js --config contract.config.json docs/contract.md
```

Keep project-specific config next to the consuming document, not inside the
generic converter source.

## Layout Fixes

For document-specific LaTeX tweaks, create a small `.tex` include file and pass
it with `--include`.

Example include:

```tex
\hyphenation{AGREEMENT}
\makeatletter
\renewcommand\section{\@startsection {section}{1}{\z@}%
  {-3.5ex \@plus -1ex \@minus -.2ex}%
  {2.3ex \@plus.2ex}%
  {\raggedright\normalfont\LARGE\bfseries}}
\makeatother
```

Then:

```bash
node src/cli.js docs/input.md --include contract-header.tex
```

## Verification

After generation, verify output:

```bash
pdfinfo out/input.pdf
pdffonts out/input.pdf
pdftotext out/input.pdf -
```

For visual checks, render a page:

```bash
pdftoppm -f 1 -l 1 -png -r 144 out/input.pdf /tmp/input-page
```

## Troubleshooting

- If `pandoc` or `xelatex` is missing, run `node src/cli.js --check`.
- If fonts are missing, switch from installed font names to local font files.
- If a signature line becomes a horizontal rule, avoid standalone underscore-only
  lines and use labelled fields such as `Signature: _____________________`.
- If a schedule or appendix should start on a new page, add `\newpage` before
  its heading in the Markdown.
