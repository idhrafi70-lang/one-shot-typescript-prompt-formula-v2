# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/idhrafi70-lang/one-shot-typescript-prompt-formula-v2/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/idhrafi70-lang/one-shot-typescript-prompt-formula-v2/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Evening revision of this make.fun entry, rebuilt on 8 December 2026
after blind round 1 ranked the previous formula 491 of 2612, nine
places above the 500-seat final cutoff.

## What changed tonight

- Strictness is named, not gestured at: tsconfig strict plus
  noUncheckedIndexedAccess, so indexed access cannot smuggle
  undefined past the checker.
- The double-assertion escape hatch is closed by name: casting
  through unknown to a target type is banned alongside every other
  assertion, ts-ignore, ts-expect-error, non-null bang and
  eslint-disable.
- The verification gate can no longer fail on a missing script:
  the agent must add any missing typecheck, lint, test and build
  scripts to package.json before running them.
- Proof means exit codes, tests passed of total, and each
  acceptance check verified, plus README run commands so a human
  can start the app without reading the source.
- Secrets in code joined dead code, TODOs and stubs on the ban
  list, at a cost of one word.

## What stayed

The placeholders that make it reusable ([APP], [TYPE: cli|api|web],
[STACK], [FEATURES], [DEPS], [ACCEPTANCE]), explicit input and
output types on every function, unknown-and-validate at every
untyped boundary, typed errors with no silent catch, feature
folders of small single-purpose modules, and the ask-nothing rule:
fill gaps with the simplest safe default and note them.

## Validation before replacing the live formula

Scored against the live text on a 26-point rubric from the judge
brief (26/26 vs 21/26); an independent reference judge picked the
new text in both presentation orders.

## Run it

```sh
node main.ts
```

Writes the 987-character formula to `/output/entry.txt`,
deterministically, inside the 1-1000 character gate. Paste it to
an AI coding agent, fill the brackets, ship in one pass.
