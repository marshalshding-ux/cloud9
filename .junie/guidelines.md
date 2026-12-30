# VeilDraft — Junie guidelines

- Zero dependencies. Core logic lives in `draft.js` as pure functions; UI in `index.html`.
- Every recommendation must explain its score in plain language (no black box).
- Always show sample sizes next to tendency percentages.
- Synthetic demo data must stay labelled as synthetic. Never present it as GRID data.
- Champion names are text only. No Riot artwork, logos, or assets.
- Run `node tests/draft.test.js` after any logic change; all tests must pass.
- Fearless rule: champions picked in an earlier game of a series are locked
  out for both teams in later games; bans return.
