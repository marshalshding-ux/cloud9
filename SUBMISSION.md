# Cloud9 × JetBrains submission pack — VeilDraft

- Event: https://cloud9.devpost.com/ (Category 2, LoL)
- Deadline: 2027-01-12 11:00 PT = 2027-01-13 03:00 Asia/Shanghai
- Prizes: Cat2 winner $6,000 + GDC trip; runner-up $2,000;
  bonus Best AI-Powered Workflow Story $1,000 (1 winner each)
- Registered: solo, Young, Devpost (2026-12-29). No Discord (optional only).
- JetBrains promo codes: out of supply as of 2026-12-29 (official rules).
  Free route: Junie Lite with a free JetBrains account (no card), or a free
  JetBrains IDE. MUST genuinely use one before submitting — Round 1 is
  pass/fail on category fit + reasonable JetBrains tool use.

## Required to submit (official rules + submission specifics)
- [ ] Public GitHub repo with all source + LICENSE at root
      (encouraged: commit .idea/.junie/.air as evidence)
- [ ] Working demo link (GitHub Pages from the repo)
- [ ] Demo video ≤3 min, public on YouTube, showing it working
- [ ] Text description: features + which JetBrains tools, what each did
- [ ] Methodology write-up: approach + how it solves the category problem
- [ ] Category: Category 2 (LoL)
- [ ] Bonus: direct URL to AI_SHOWCASE.md in the repo

## Devpost description (paste-ready, fill JetBrains line after real session)

**VeilDraft — Fearless Draft Memory for Coaches**

Coaches lose draft prep in spreadsheets: opponent tendencies in one tab,
Fearless lockouts in another, and the reason for a ban gone by Game 3.
VeilDraft is one board with memory: scouting tendencies ranked with sample
sizes ("Sejuani picked 28/40, first-picked 19, 68% win rate"), macro
context (dragon setups, Herald trades, Baron windows), a Fearless-ready
20-step draft board where earlier picks lock out and pool depth per role
updates live, ban/pick recommendations that explain every point of their
score, opponent-turn predictions, a transparent live win-probability
model, and an exportable decision trace so staff can audit every call
after the series. Coach notes persist across sessions on-device.

Methodology: pure-function core (draft.js) + zero-dependency UI. Tendency
scoring weights pick rate, first-pick rate and win rate; pick scoring adds
synergy, counter tags, role coverage and a Fearless flex-economy penalty
for burning flex picks in Game 1. Win probability is a logistic model over
comp power, tag coverage and engage — formula shown in the UI, no black
box. Demo scouting data is synthetic and labelled; GRID data is optional
in this category and the SAMPLE object is the import point for real GRID
exports. Champion names are text only; no Riot assets.

JetBrains tools: IntelliJ IDEA Community Edition 2025.2.3 (free) —
opened/trusted the project (committed .idea/ as evidence), edited the
recommendation tie-break in draft.js, added its test assertion, and
ran node tests/draft.test.js in the IDE terminal (all passed;
screenshot jetbrains-ide-session.png). Junie guidelines are in
.junie/guidelines.md; Junie itself was not used because its CLI
authorization callback never completed — see AI_SHOWCASE.md.

## Video script (≤3 min, screen recording + captions, no copyrighted music)
1. (0:00) Problem: spreadsheet chaos, Fearless Game 3 pool panic.
2. (0:20) Scouting memory: Sejuani 28/40 tendency with sample size; macro cards.
3. (0:50) Draft board: ban Sejuani on the recommendation, read its score breakdown.
4. (1:20) Opponent prediction turn; make picks; win probability moves, formula visible.
5. (1:50) Finish Game 1 → Game 2: picked champions Fearless-locked, pool depth shrinks.
6. (2:20) Coach memory note saved; export decision trace JSON.
7. (2:40) JetBrains workflow: IDEA Community session screenshot + .idea/.junie; closing line.

## Probability / EV (honest)
6,734 participants at last check; 2 paid places in Category 2 + 1 bonus.
Realistic win chance for a solo synthetic-data entry: well under 1%.
EV is small; the entry is worth finishing because the build is done and
submission is free, not because the odds are good.
