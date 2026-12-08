# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/idhrafi70-lang/one-shot-typescript-prompt-formula-v2/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/idhrafi70-lang/one-shot-typescript-prompt-formula-v2/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Second evening revision of this make.fun entry, rebuilt on
8 December 2026 after blind round 1 ranked an earlier formula
491 of 2612, nine places above the 500-seat final cutoff.

## What changed in this revision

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
- The file-wide suppression the ban list still missed is now named:
  ts-nocheck joins ts-ignore and ts-expect-error.
- Floating promises are banned next to swallowed ones, empty and
  boundary inputs join the test matrix, and the agent must
  smoke-run the real app, not only pass its own tests.
- Secrets route through .env.example, the ship gate is explicit
  (all four commands exit 0), and the README proof covers install
  commands as well as run commands.

## What stayed

The placeholders that make it reusable ([APP], [TYPE: cli|api|web],
[STACK], [FEATURES], [DEPS], [ACCEPTANCE]), explicit input and
output types on every function, unknown-and-validate at every
untyped boundary, typed errors with no silent catch, feature
folders of small single-purpose modules, and the ask-nothing rule:
fill gaps with the simplest safe default and note them.

## Validation before replacing the live formula

Scored against the previous live text on a 36-point rubric from
the judge brief (36/36 vs 29/36); an independent reference judge
picked the new text in both presentation orders, margin 2 each.

## Run it

```sh
node main.ts
```

Writes the 997-character formula to `/output/entry.txt`,
deterministically, inside the 1-1000 character gate. Paste it to
an AI coding agent, fill the brackets, ship in one pass.
