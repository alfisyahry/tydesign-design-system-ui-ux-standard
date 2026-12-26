// Token sync: DESIGN.md frontmatter is the single source.
// `node tools/tokens.mjs`        writes examples/tokens.css
// `node tools/tokens.mjs --check` fails if examples/tokens.css differs.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

export function readTokens() {
  const md = readFileSync(join(root, "DESIGN.md"), "utf8");
  const front = md.split(/^---$/m)[1];
  if (!front) throw new Error("DESIGN.md frontmatter not found");
  const tokens = {};
  let section = "";
  for (const line of front.split("\n")) {
    const sec = line.match(/^([a-z-]+):\s*$/);
    if (sec) { section = sec[1]; continue; }
    const kv = line.match(/^  ([a-z0-9-]+):\s*(.+)$/);
    if (!kv || !section) continue;
    let value = kv[2].trim().replace(/^"|"$/g, "");
    if (value.startsWith("{")) {
      // inline typography map: keep font-size only
      const size = value.match(/font-size:\s*([0-9]+px)/);
      if (!size) continue;
      value = size[1];
    }
    tokens[`${section}-${kv[1]}`] = value;
  }
  return tokens;
}

export function tokensCss(tokens) {
  const lines = Object.entries(tokens)
    .filter(([, v]) => !v.includes("<") && !v.includes("px-"))
    .map(([k, v]) => `  --${k}: ${v};`);
  return `/* Generated from DESIGN.md frontmatter by tools/tokens.mjs. Do not edit. */\n:root {\n${lines.join("\n")}\n}\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const css = tokensCss(readTokens());
  const target = join(root, "examples", "tokens.css");
  if (process.argv.includes("--check")) {
    let current = "";
    try { current = readFileSync(target, "utf8"); } catch {}
    if (current !== css) {
      console.error("examples/tokens.css is out of sync with DESIGN.md. Run: node tools/tokens.mjs");
      process.exit(1);
    }
    console.log("tokens.css in sync with DESIGN.md");
  } else {
    writeFileSync(target, css);
    console.log(`wrote ${target}`);
  }
}
