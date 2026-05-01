# Configuration Reference

`mdtopdf` accepts configuration from presets, a JSON config file, and CLI flags.
CLI flags always win.

```bash
node src/cli.js --config document.config.json input.md
```

## Top-Level Fields

| Field | Type | Description |
| --- | --- | --- |
| `preset` | string | One of `default`, `plain`, `letterhead`, or `company` |
| `out` | string | Output PDF path |
| `pdfEngine` | string | Pandoc PDF engine, usually `xelatex` |
| `papersize` | string | Paper size such as `a4` or `letter` |
| `margin` | string | Simple margin value such as `2.5cm` |
| `geometry` | string | Raw LaTeX geometry value; overrides `margin` |
| `fontsize` | string | Base font size such as `11pt` |
| `lineheight` | string | Line spacing multiplier |
| `pageNumbers` | boolean | Whether page numbers should be shown |
| `defaults` | string | Pandoc defaults file |
| `metadata` | string or string[] | Pandoc metadata file(s) |
| `include` | string or string[] | LaTeX header include file(s) |

## Installed Font Fields

Use these when the target machine has the fonts installed system-wide.

| Field | Type | Description |
| --- | --- | --- |
| `font` | string | Main font name passed as Pandoc `mainfont` |
| `mono` | string | Monospace font name passed as Pandoc `monofont` |

## Portable Font File Fields

Use these for reproducible output across machines.

| Field | Type | Description |
| --- | --- | --- |
| `fontFamily` | string | Family label used in generated LaTeX |
| `fontDir` | string | Directory containing font files |
| `fontRegular` | string | Regular font filename |
| `fontBold` | string | Bold font filename |
| `fontItalic` | string | Italic font filename |
| `fontBoldItalic` | string | Bold italic font filename |

When `fontDir` is set, font file fields should usually be filenames, not paths.
The directory path is resolved relative to the config file.

## Logo Header Fields

Branding is optional and fully external to the tool.

| Field | Type | Description |
| --- | --- | --- |
| `logo` | string | Logo image path |
| `logoHeight` | string | Logo height such as `1.2cm` |
| `logoAllPages` | boolean | Whether the logo appears on every page |
| `headheight` | string | Header height, often `44pt` or larger |
| `headsep` | string | Space between header and document body |

## CJK Helper Fields

These define LaTeX helper font families for documents that need CJK snippets.

| Field | Type | Description |
| --- | --- | --- |
| `cjk` | boolean | Enable CJK helper font definitions |
| `cjkCn` | string | Chinese font family |
| `cjkJp` | string | Japanese font family |
| `cjkKr` | string | Korean font family |

## Example: Generic Document

```json
{
  "preset": "default",
  "out": "out/document.pdf",
  "fontsize": "11pt",
  "lineheight": "1.15"
}
```

## Example: Letterhead

```json
{
  "preset": "letterhead",
  "out": "out/document.pdf",
  "logo": "assets/logo.png",
  "logoAllPages": true,
  "logoHeight": "1.2cm",
  "headheight": "44pt",
  "headsep": "20pt"
}
```

## Example: Local Font Files

```json
{
  "preset": "default",
  "fontFamily": "DocumentFont",
  "fontDir": "fonts",
  "fontRegular": "NotoSerif-Regular.ttf",
  "fontBold": "NotoSerif-Bold.ttf",
  "fontItalic": "NotoSerif-Italic.ttf",
  "fontBoldItalic": "NotoSerif-BoldItalic.ttf"
}
```

