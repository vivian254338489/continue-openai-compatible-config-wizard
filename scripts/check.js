import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { generateConfig } from "../src/generator.js";

const required = [
  "README.md",
  "LICENSE",
  ".env.example",
  "package.json",
  "src/cli.js",
  "src/generator.js",
  "examples/continue-config.json",
  "examples/smoke-tests.sh",
  "docs/setup.md",
  "docs/coding-assistant-notes.md",
  "docs/utm-links.md",
  "scripts/scan-secrets.js",
  "CONTRIBUTING.md"
];

const missing = required.filter((file) => !existsSync(file));
if (missing.length) throw new Error(`Missing files: ${missing.join(", ")}`);

const generated = generateConfig({
  baseUrl: "https://www.tken.shop/v1",
  model: "demo-chat",
  title: "tken-chat",
  embeddingModel: "demo-embedding"
});

for (const text of ["apiBase", "https://www.tken.shop/v1", "tken-chat", "not an official Continue plugin"]) {
  if (!JSON.stringify(generated).includes(text)) throw new Error(`Generated config missing: ${text}`);
}

const cli = spawnSync(process.execPath, ["src/cli.js", "--base-url", "https://www.tken.shop/v1", "--model", "demo-chat", "--title", "tken-chat"], {
  encoding: "utf8"
});
if (cli.status !== 0 || !cli.stdout.includes("continue-openai-compatible-config-wizard")) {
  console.error(cli.stdout);
  console.error(cli.stderr);
  process.exit(cli.status || 1);
}

console.log("check ok");
