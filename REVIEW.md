# Review rules

Rules for reviewing changes to this repository. The Claude review in CI (`.github/workflows/claude-code-review.yml`) and a local `/code-review` both read this file. Coding rules live in `CLAUDE.md`.

## Settled project decisions: never flag these

These are deliberate rulings, not oversights. Raising them again wastes review cycles. Read this section before you read anything else.

- **Roster cards are left-aligned on purpose.** The 120rem cap is intentionally not `mx-auto` centered. Do not suggest centering.
- **Mobile is deferred.** V2 slices are not expected to carry mobile affordances; a single consolidated mobile pass happens at the end of the redesign. Do not flag missing responsive handling in a slice.
- **Gear-slot jumps are Alt+Click only, by ruling.** Plain click must not navigate. The discoverability and keyboard trade-off was decided deliberately and has an Enter-key and accessible-tooltip fallback. Do not propose plain-click navigation or re-argue the trade-off.
- **The legacy V1 shell is frozen.** Do not propose refactors, cleanups, or modernization of legacy V1 code paths. Changes there are restricted to parity fixes.

If a change genuinely conflicts with one of these, describe the conflict rather than restating the settled preference as a defect.

## Do not flag

- Style, formatting, naming, or general "code quality" opinions.
- Type errors, unused variables, and anything else the type-checker or linter already reports. CI covers these.
- A missing `frontend/src/data/releaseNotes.ts` entry. The "Release Notes Required" job is a required check and reports this in seconds, faster than a review can.
- Pre-existing issues the PR did not introduce.
- Missing test coverage as a general concern. Only raise tests when the PR changes existing test behavior in a way that silently weakens it.
- Problems that depend on specific inputs or state you cannot demonstrate.
- Anything already silenced deliberately in code (lint-ignore or `design-system-ignore` with a stated reason).
