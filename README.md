# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/idhrafi70-lang/one-shot-typescript-prompt-formula-v2/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/idhrafi70-lang/one-shot-typescript-prompt-formula-v2/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A make.fun entry for "One-Shot TypeScript Prompt Formula"
(u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

`main.ts` writes a reusable prompt formula to `/output/entry.txt`. Paste the
formula to an AI coding agent, fill in the bracketed slots, and it ships a
clean TypeScript app in a single pass.

## What the formula covers

- **Role:** a senior TypeScript engineer shipping one app in one pass.
- **Non-negotiables:** strict mode on; no escape hatches (`any`, type
  assertions, ts-ignore, non-null assertions); explicit types on every
  function; typed errors only, never a silent catch or swallowed promise.
- **Scope:** exactly the listed features, using only the listed dependencies.
- **Layout:** small single-purpose modules under `src/`, grouped by feature;
  no dead code, no TODOs, no stubs.
- **One-shot rule:** ask nothing; fill gaps from the brief, and where a
  detail is missing pick the simplest safe default and say so.
- **Proof before shipping:** typecheck, lint, tests and build must all pass;
  every feature and every error path covered by a test; then report the
  commands run, tests passed out of total, and each acceptance check verified.

## Run

```sh
node main.ts   # Node 22.18+ runs TypeScript directly
```

Writes `/output/entry.txt` (UTF-8, 1–1000 characters). Run it twice: the
output is byte-identical.

## Files

- `main.ts` — the entry program.
- `LICENSE` — MIT.
- `.makefun/owner.json` — claim file for the entry wallet.
