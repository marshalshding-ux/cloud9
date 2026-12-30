# Best AI-Powered Workflow Story — VeilDraft

> Status: JetBrains IDE session completed 2026-12-30 (see log below).
> Junie was NOT used: its CLI authorization callback never reached the
> local process, so no Junie session is claimed. `.junie/guidelines.md`
> remains in the repo as the prepared agent guidelines.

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

## JetBrains session log (real session, 2026-12-30)

- Tool used: IntelliJ IDEA Community Edition 2025.2.3 (build
  IC-252.26830.84), downloaded from JetBrains, SHA-256 verified against
  the official checksum. Free Community Edition; no account, no card,
  no purchase. Data sharing declined ("Don't Send").
- What was done in the IDE: opened and trusted this project folder
  (the IDE generated `.idea/` — modules.xml, misc.xml, workspace.xml,
  cloud9-jetbrains.iml — committed as evidence); navigated `draft.js`
  with Find; edited the recommendation sort in `recommend()` to break
  score ties deterministically by champion name
  (`(b.score - a.score) || a.name.localeCompare(b.name)`); added a
  matching assertion block in `tests/draft.test.js` verifying
  score-desc/name-asc ordering over the full 30-champion ranking;
  ran `node tests/draft.test.js` in the IDE's integrated terminal —
  output: "all VeilDraft tests passed".
- Evidence: `jetbrains-ide-session.png` (IDE with project tree,
  `.idea`/`.junie` folders, test file, and terminal test output) and
  the `.idea/` directory in this repo.
- Junie: Junie CLI was installed and its free-account authorization
  was started, but the browser callback never reached the local
  process, so Junie made no changes and is not claimed as used.
  `.junie/guidelines.md` documents the constraints prepared for it
  (explain every score, show sample sizes, label synthetic data,
  Fearless semantics, tests must pass).

## Honest limits

The scouting sample is synthetic and labelled; GRID import is a defined
shape, not yet wired to live GRID data. The win-probability model is a
transparent heuristic, not a trained model — deliberately, so coaches can
see exactly why it moves.
