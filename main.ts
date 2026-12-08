// One-Shot TypeScript Prompt Formula
// Writes a reusable prompt formula to /output/entry.txt (or ./output/entry.txt
// when /output is not mounted, e.g. local verification runs).
// Node stdlib only, no network, deterministic.

import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `You are a senior TypeScript engineer. In ONE pass, build <APP> - <FEATURE> - using <STACK>. No fix round: ship it clean, typed, tested, zero known bugs.

NON-NEGOTIABLE: strict mode on. No \`any\`, no \`as\` casts, no @ts-ignore, no non-null assertions. Type every function end to end; validate unknown input at the boundary with a type guard. Errors are values: return Result<T, E> or throw a typed error; never swallow an error, never leave a catch empty. No TODOs, no stubs, no dead code, no invented APIs: use only documented <STACK> libraries.

PROOF BEFORE SHIPPED: run \`npm test\` (unit tests for every public function and error path), \`npx tsc --noEmit\`, \`npx eslint --max-warnings 0\`, \`npm run build\`. Paste all four outputs. Any failure: fix it, then re-run all four from scratch. Shipped means all four pass in one run.

REUSE: swap <APP>, <FEATURE>, <STACK> (node, react, or cli); add <COVERAGE> or <SCOPE> to bound the work; drop tests only for spikes.`;

const outDir = existsSync("/output") ? "/output" : join(process.cwd(), "output");

// Gate (mirrors the competition gate): the entry must be valid UTF-8,
// 1-1000 characters, and not whitespace-only. Fail hard otherwise so a
// bad formula can never be submitted silently.
const bytes = Buffer.from(FORMULA, "utf8");
if (bytes.toString("utf8") !== FORMULA) {
  throw new Error("entry is not valid UTF-8 (round-trip mismatch)");
}
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`entry is ${FORMULA.length} chars, must be 1-1000`);
}
if (!FORMULA.trim()) {
  throw new Error("entry is whitespace-only");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
