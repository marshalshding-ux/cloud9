# VeilDraft — Fearless Draft Memory for Coaches

**Cloud9 × JetBrains: Sky's The Limit Hackathon 2026 — Category 2
(LoL Macro Scouting & Draft Management System)**

Coaches lose draft prep in spreadsheets: opponent tendencies live in one tab,
Fearless Draft lockouts in another, and the *reason* for a ban is lost by
Game 3. VeilDraft puts all three on one board, with memory.

## What it does

- **Scouting memory with evidence** — repeat pick/ban tendencies ranked by
  presence, always with sample size ("Sejuani picked in 28/40 games (70%),
  first-picked 19 times, win rate 68%"). No naked percentages.
- **Macro context** — first-dragon setup, Herald trades, Baron windows and
  lane-swap rates, each with its own `n`.
- **Fearless-ready draft board** — real 20-step pro draft order; champions
  picked in earlier games lock out for both teams in later games, bans
  return. Pool depth per role updates live, so a coach sees a role drying
  up before Game 5 does.
- **Recommendations that explain themselves** — every suggested ban/pick
  shows its score breakdown (base power, tendency denied, synergy, counter,
  role coverage, Fearless flex economy). Opponent turns show a *prediction*
  ranked by their tendencies. No black box.
- **Live draft win probability** — transparent logistic model over comp
  power, tag coverage and engage presence, with the formula on screen.
- **Decision trace** — every move is recorded and hashed; export the trace
  as JSON to audit "why did we ban this?" after the series.
- **Coach memory** — notes persist across sessions on the device
  (localStorage), recalled next prep session. No account, no server.

## Lineage

VeilDraft is a significant rebuild of VeilMemory (a multi-agent shared-memory
privacy coach) for draft preparation: the shared-memory and decision-trace
architecture carries over, the domain logic — tendencies, Fearless lockouts,
draft order, recommendation scoring — is new for this hackathon.

## Data honesty

The bundled scouting sample is **synthetic demo data, labelled as such in
the UI**. GRID data is optional in Category 2; the `SAMPLE` object in
`draft.js` is the import point for real GRID exports (same shape:
`games`, per-champion `picks/bans/firstPicks/wins`, macro rates).
Champion names are plain text; no Riot artwork, logos or assets are used.

## Run it

No build, no dependencies:

```sh
# any static server, or just open index.html
python3 -m http.server 8080   # then http://localhost:8080
node tests/draft.test.js      # core-logic tests
```

## JetBrains tools

IntelliJ IDEA Community Edition 2025.2.3 (free) was used to open this
project, edit the recommendation tie-break in `draft.js`, add its test,
and run the test suite in the IDE terminal — see
[AI_SHOWCASE.md](AI_SHOWCASE.md) and `jetbrains-ide-session.png`.
The generated `.idea/` folder is committed as evidence. Junie
guidelines live in `.junie/guidelines.md` (Junie itself was not used;
its authorization callback never completed).

## License

MIT — see [LICENSE](LICENSE).
