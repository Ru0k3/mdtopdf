import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import {
  buildPandocArgs,
  cleanupTempFiles,
  loadConfig,
  resolveOptions
} from "../src/index.js";

test("resolveOptions uses generic default preset", () => {
  const options = resolveOptions();

  assert.equal(options.preset, "default");
  assert.equal(options.pdfEngine, "xelatex");
  assert.equal(options.papersize, "a4");
  assert.equal(options.pageNumbers, true);
});

test("CLI options override JSON config", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mdtopdf-test-"));
  const configPath = path.join(dir, "config.json");

  fs.writeFileSync(
    configPath,
    JSON.stringify({
      preset: "plain",
      fontsize: "10pt",
      margin: "3cm"
    })
  );

  const options = resolveOptions({
    config: configPath,
    fontsize: "12pt"
  });

  assert.equal(options.preset, "plain");
  assert.equal(options.fontsize, "12pt");
  assert.equal(options.margin, "3cm");

  fs.rmSync(dir, { recursive: true, force: true });
});

test("loadConfig resolves path values relative to the config file", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mdtopdf-test-"));
  const configPath = path.join(dir, "config.json");

  fs.writeFileSync(
    configPath,
    JSON.stringify({
      logo: "assets/logo.png",
      include: ["latex/header.tex"],
      metadata: "metadata.yaml",
      fontDir: "fonts",
      fontRegular: "NotoSerif-Regular.ttf"
    })
  );

  const config = loadConfig(configPath);

  assert.equal(config.logo, path.join(dir, "assets/logo.png"));
  assert.deepEqual(config.include, [path.join(dir, "latex/header.tex")]);
  assert.deepEqual(config.metadata, [path.join(dir, "metadata.yaml")]);
  assert.equal(config.fontDir, path.join(dir, "fonts"));
  assert.equal(config.fontRegular, "NotoSerif-Regular.ttf");

  fs.rmSync(dir, { recursive: true, force: true });
});

test("buildPandocArgs infers output path for one input file", () => {
  const { args, outputPath } = buildPandocArgs(resolveOptions(), ["docs/example.md"]);

  assert.equal(outputPath, "docs/example.pdf");
  assert.deepEqual(args.slice(-3), ["-o", "docs/example.pdf", "docs/example.md"]);
});

test("buildPandocArgs rejects ambiguous output without dry-run", () => {
  assert.throws(
    () => buildPandocArgs(resolveOptions(), ["a.md", "b.md"]),
    /Output path is required/
  );
});

test("buildPandocArgs creates configurable logo header", () => {
  const { args, tempFiles } = buildPandocArgs(
    resolveOptions({
      out: "out.pdf",
      logo: "brand/logo.png",
      logoAllPages: true,
      logoHeight: "1.3cm",
      headheight: "48pt",
      headsep: "24pt"
    }),
    ["input.md"]
  );

  const includeArg = args.find((arg) => arg.startsWith("--include-in-header="));
  assert.ok(includeArg);

  const headerPath = includeArg.replace("--include-in-header=", "");
  const header = fs.readFileSync(headerPath, "utf8");
  assert.match(header, /documentheader/);
  assert.match(header, /logo\.png/);
  assert.match(header, /height=1\.3cm/);
  assert.match(args.join(" "), /geometry=margin=2\.5cm,headheight=48pt,headsep=24pt/);

  cleanupTempFiles(tempFiles);
});

test("buildPandocArgs supports font files without requiring installed fonts", () => {
  const { args, tempFiles } = buildPandocArgs(
    resolveOptions({
      out: "out.pdf",
      fontFamily: "ExampleFont",
      fontDir: "fonts",
      fontRegular: "Example-Regular.ttf",
      fontBold: "Example-Bold.ttf"
    }),
    ["input.md"]
  );

  const includeArg = args.find((arg) => arg.startsWith("--include-in-header="));
  assert.ok(includeArg);

  const headerPath = includeArg.replace("--include-in-header=", "");
  const header = fs.readFileSync(headerPath, "utf8");
  assert.match(header, /\\setmainfont/);
  assert.match(header, /Path=.*fonts\//);
  assert.match(header, /UprightFont=\{Example-Regular\.ttf\}/);
  assert.match(header, /BoldFont=\{Example-Bold\.ttf\}/);

  assert.equal(args.join(" ").includes("mainfont=ExampleFont"), false);

  cleanupTempFiles(tempFiles);
});

test("buildPandocArgs treats any font file field as a file font configuration", () => {
  const { args, tempFiles } = buildPandocArgs(
    resolveOptions({
      out: "out.pdf",
      fontFamily: "ExampleFont",
      fontBoldItalic: "Example-BoldItalic.ttf"
    }),
    ["input.md"]
  );

  const includeArg = args.find((arg) => arg.startsWith("--include-in-header="));
  assert.ok(includeArg);

  const headerPath = includeArg.replace("--include-in-header=", "");
  const header = fs.readFileSync(headerPath, "utf8");
  assert.match(header, /BoldItalicFont=\{Example-BoldItalic\.ttf\}/);
  assert.equal(args.join(" ").includes("mainfont=ExampleFont"), false);

  cleanupTempFiles(tempFiles);
});
