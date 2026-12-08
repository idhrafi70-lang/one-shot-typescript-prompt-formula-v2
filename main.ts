import { mkdirSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula.
// Paste the text below to an AI coding agent, fill in the bracketed slots,
// and it ships a clean TypeScript app in a single pass.
const FORMULA = `You are a senior TypeScript engineer shipping [APP] on [STACK] in one pass. Non-negotiables: strict mode on; no 'any', no type assertions to dodge the checker, no ts-ignore, no ts-expect-error — same escape hatch, it hides checker errors too; no non-null assertions; every function declares input and output types; every failure returns a typed error — never a silent catch or swallowed promise. Build [FEATURES]. Dependencies allowed: [DEPS] — nothing else. Layout: src/ grouped by feature, one small single-purpose module each; no dead code, no TODOs, no stubs. Ask nothing: fill every gap from this brief, and where a detail is missing pick the simplest safe default and say so. Prove it before you call it done: run npm run typecheck, npm run lint, npm test and npm run build, fix every failure until all four pass, and test each feature and each error path. Ship only when all four are green, then report commands run, tests passed of total, and each [ACCEPTANCE] check verified.`;

mkdirSync("/output", { recursive: true });
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${FORMULA.length}`);
}
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`wrote /output/entry.txt (${FORMULA.length} characters)`);
