# Best AI-Powered Workflow Story — VeilDraft

> Status: draft. The JetBrains session log below must be filled from the
> actual Junie / JetBrains IDE session before submission — nothing here is
> claimed until it has really been run.

## The problem AI helped solve

VeilDraft started as VeilMemory, a shared-memory privacy coach. The
hackathon categories (VALORANT scouting, LoL draft management, event
minigame) meant the old app could not be resubmitted as-is; it had to be
rebuilt around a coaching workflow. The hard parts were not the UI but the
rules: exact pro draft order, Fearless Draft lockout semantics (picks lock,
bans return), and a recommendation score a coach can interrogate instead of
a black-box number.

## How the build was structured for an AI coding agent

- Core logic (`draft.js`) is pure functions with zero dependencies, so an
  agent can change scoring and prove it with `node tests/draft.test.js`.
- `.junie/guidelines.md` encodes the non-negotiables for Junie: explain
  every score, always show sample sizes, label synthetic data, no Riot
  assets, Fearless semantics, tests must pass.
- Tests caught a real bug during development: the win-probability logistic
  saturated to 100% after one pick. The scale was fixed and the formula is
  shown in the UI.

## JetBrains session log (fill from the real session)

- Tool used: <!-- Junie CLI (Junie Lite) / PyCharm — record which -->
- Account / plan: <!-- free JetBrains account, Junie Lite, no card -->
- Tasks given to Junie: <!-- e.g. review draft.js scoring, add a test,
  refactor recommendation explanations -->
- What Junie changed: <!-- files + summary -->
- What was accepted / rejected and why: <!-- honest notes -->
- Screenshot or terminal log: <!-- attach -->

## Honest limits

The scouting sample is synthetic and labelled; GRID import is a defined
shape, not yet wired to live GRID data. The win-probability model is a
transparent heuristic, not a trained model — deliberately, so coaches can
see exactly why it moves.
