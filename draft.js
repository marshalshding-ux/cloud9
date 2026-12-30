/* VeilDraft core logic — pure, testable, zero dependencies.
   Lineage: VeilMemory's shared-memory + decision-trace architecture,
   rebuilt for Fearless Draft coaching (Cloud9 x JetBrains, Category 2).
   Sample data below is synthetic and labelled as such in the UI;
   GRID data is optional per the rules and can replace SAMPLE via import. */
(function (root) {
  "use strict";

  // Champion pool: name, roles, tags, base power (0-100, patch-relative prior)
  var CHAMPIONS = [
    ["Aatrox",["Top"],["engage","sustain"],78],["Renekton",["Top","Mid"],["early","dive"],74],
    ["K'Sante",["Top"],["tank","peel"],72],["Jax",["Top","Jungle"],["scaling","split"],76],
    ["Camille",["Top"],["pick","split"],75],["Rumble",["Top"],["aoe","early"],77],
    ["Sejuani",["Jungle"],["engage","tank"],76],["Vi",["Jungle"],["pick","dive"],78],
    ["Xin Zhao",["Jungle"],["early","dive"],73],["Maokai",["Jungle","Support"],["engage","vision"],71],
    ["Kindred",["Jungle"],["scaling","carry"],72],["Lee Sin",["Jungle"],["early","pick"],74],
    ["Ahri",["Mid"],["pick","roam"],79],["Azir",["Mid"],["scaling","dps"],76],
    ["Orianna",["Mid"],["aoe","scaling"],75],["Sylas",["Mid"],["dive","sustain"],74],
    ["Taliyah",["Mid","Jungle"],["roam","zone"],73],["Akali",["Mid","Top"],["dive","carry"],75],
    ["Ashe",["ADC","Support"],["pick","vision"],77],["Varus",["ADC"],["poke","pick"],74],
    ["Kai'Sa",["ADC"],["dive","scaling"],78],["Ezreal",["ADC"],["poke","safe"],73],
    ["Jinx",["ADC"],["scaling","dps"],76],["Lucian",["ADC"],["early","burst"],72],
    ["Nautilus",["Support"],["engage","pick"],76],["Rakan",["Support"],["engage","peel"],77],
    ["Lulu",["Support"],["peel","enchant"],74],["Renata Glasc",["Support"],["disengage","zone"],73],
    ["Leona",["Support"],["engage","tank"],72],["Karma",["Support","Mid"],["poke","shield"],71]
  ].map(function (c) { return { name: c[0], roles: c[1], tags: c[2], power: c[3] }; });

  // Synthetic scouting sample: opponent pick/ban history (labelled in UI).
  // picks/bans/firstPicks/wins out of `games` scouted.
  var SAMPLE = {
    opponent: "Sample Opponent (synthetic demo data)",
    games: 40,
    history: {
      "Sejuani":    { picks: 28, bans: 6,  firstPicks: 19, wins: 19 },
      "Ahri":       { picks: 24, bans: 9,  firstPicks: 11, wins: 15 },
      "Ashe":       { picks: 22, bans: 5,  firstPicks: 8,  wins: 13 },
      "Aatrox":     { picks: 21, bans: 8,  firstPicks: 6,  wins: 12 },
      "Rakan":      { picks: 20, bans: 4,  firstPicks: 3,  wins: 12 },
      "Kai'Sa":     { picks: 19, bans: 7,  firstPicks: 5,  wins: 10 },
      "Vi":         { picks: 17, bans: 6,  firstPicks: 9,  wins: 9 },
      "Rumble":     { picks: 15, bans: 11, firstPicks: 4,  wins: 9 },
      "Azir":       { picks: 14, bans: 3,  firstPicks: 2,  wins: 7 },
      "Nautilus":   { picks: 14, bans: 2,  firstPicks: 1,  wins: 8 },
      "Jax":        { picks: 12, bans: 5,  firstPicks: 2,  wins: 7 },
      "Varus":      { picks: 11, bans: 4,  firstPicks: 3,  wins: 5 },
      "Orianna":    { picks: 10, bans: 2,  firstPicks: 1,  wins: 5 },
      "Renekton":   { picks: 9,  bans: 3,  firstPicks: 2,  wins: 4 },
      "Lulu":       { picks: 8,  bans: 6,  firstPicks: 0,  wins: 5 }
    },
    macro: [
      { label: "First dragon setup", rate: 0.68, n: 40, note: "Jungle paths bot-side after first clear in 27/40 games" },
      { label: "Herald trade", rate: 0.55, n: 40, note: "Trades Herald for dragon when behind on bot prio" },
      { label: "Baron at 25:00 window", rate: 0.42, n: 40, note: "Starts Baron before 26:00 in 17/40 games when ahead" },
      { label: "Lane swap vs ranged top", rate: 0.61, n: 18, note: "Swaps in 11/18 games against ranged top laners" }
    ]
  };

  // Standard pro draft order: [side, action]  side: B=blue(Cloud9), R=red
  var DRAFT_ORDER = [
    ["B","ban"],["R","ban"],["B","ban"],["R","ban"],["B","ban"],["R","ban"],
    ["B","pick"],["R","pick"],["R","pick"],["B","pick"],["B","pick"],["R","pick"],
    ["R","ban"],["B","ban"],["R","ban"],["B","ban"],
    ["R","pick"],["B","pick"],["B","pick"],["R","pick"]
  ];

  function tendency(name, sample) {
    var h = (sample || SAMPLE).history[name];
    var games = (sample || SAMPLE).games;
    if (!h) return { picks: 0, bans: 0, firstPicks: 0, wins: 0, pickRate: 0, banRate: 0, winRate: null, presence: 0 };
    return {
      picks: h.picks, bans: h.bans, firstPicks: h.firstPicks, wins: h.wins,
      pickRate: h.picks / games, banRate: h.bans / games,
      winRate: h.picks ? h.wins / h.picks : null,
      presence: (h.picks + h.bans) / games
    };
  }

  function insights(sample) {
    sample = sample || SAMPLE;
    return Object.keys(sample.history).map(function (name) {
      var t = tendency(name, sample);
      return { name: name, games: sample.games, picks: t.picks, bans: t.bans,
               firstPicks: t.firstPicks, pickRate: t.pickRate, winRate: t.winRate,
               presence: t.presence,
               text: name + " picked in " + t.picks + "/" + sample.games + " games (" +
                     Math.round(t.pickRate * 100) + "%), first-picked " + t.firstPicks +
                     " times, win rate " + (t.winRate === null ? "n/a" : Math.round(t.winRate * 100) + "%") };
    }).sort(function (a, b) { return b.presence - a.presence; });
  }

  /* Fearless state: champions picked in earlier games of the series are
     locked out for both teams in later games. */
  function newSeries() {
    return { game: 1, lockedOut: [], blue: [], red: [], bans: [], step: 0, traces: [] };
  }
  function available(state) {
    var used = {};
    state.lockedOut.concat(state.blue, state.red, state.bans).forEach(function (n) { used[n] = 1; });
    return CHAMPIONS.filter(function (c) { return !used[c.name]; });
  }
  function applyMove(state, name) {
    if (state.step >= DRAFT_ORDER.length) return { ok: false, error: "draft complete" };
    var pool = available(state).map(function (c) { return c.name; });
    if (pool.indexOf(name) === -1)
      return { ok: false, error: name + " is unavailable (picked, banned, or Fearless-locked)" };
    var turn = DRAFT_ORDER[state.step];
    if (turn[1] === "ban") state.bans.push(name);
    else if (turn[0] === "B") state.blue.push(name);
    else state.red.push(name);
    state.traces.push({ game: state.game, step: state.step + 1, side: turn[0], action: turn[1], champion: name });
    state.step += 1;
    return { ok: true, side: turn[0], action: turn[1] };
  }
  function nextGame(state) {
    // Fearless: every champion picked this game is locked for the rest of the series.
    state.lockedOut = state.lockedOut.concat(state.blue, state.red);
    state.blue = []; state.red = []; state.bans = []; state.step = 0;
    state.game += 1;
    return state;
  }
  function poolDepth(state, role) {
    return available(state).filter(function (c) { return c.roles.indexOf(role) !== -1; }).length;
  }

  var COUNTERS = { engage: "disengage", dive: "peel", poke: "engage", scaling: "early", pick: "vision" };
  function synergyScore(champ, allies) {
    var tags = {};
    allies.forEach(function (n) {
      var c = CHAMPIONS.filter(function (x) { return x.name === n; })[0];
      if (c) c.tags.forEach(function (t) { tags[t] = 1; });
    });
    var s = 0;
    champ.tags.forEach(function (t) { if (!tags[t]) s += 2; });        // new capability
    if (tags.engage && champ.tags.indexOf("aoe") !== -1) s += 4;        // wombo
    if (tags.dive && champ.tags.indexOf("peel") !== -1) s += 2;
    return s;
  }
  function counterScore(champ, enemies) {
    var s = 0;
    enemies.forEach(function (n) {
      var c = CHAMPIONS.filter(function (x) { return x.name === n; })[0];
      if (!c) return;
      c.tags.forEach(function (t) {
        if (COUNTERS[t] && champ.tags.indexOf(COUNTERS[t]) !== -1) s += 3;
      });
    });
    return s;
  }

  /* Transparent recommendation: every point is explained, no black box. */
  function recommend(state, sample, limit) {
    sample = sample || SAMPLE;
    if (state.step >= DRAFT_ORDER.length) return [];
    var turn = DRAFT_ORDER[state.step];
    var ours = turn[0] === "B";
    var allies = ours ? state.blue : state.red;
    var enemies = ours ? state.red : state.blue;
    var gamesLeft = Math.max(0, 5 - state.game);
    return available(state).map(function (c) {
      var t = tendency(c.name, sample);
      var parts = [];
      var score = c.power;
      parts.push("base power " + c.power);
      if (turn[1] === "ban" && ours) {
        var deny = Math.round(t.pickRate * 30 + t.firstPicks * 0.8 +
                   (t.winRate !== null && t.winRate > 0.55 ? 6 : 0));
        score += deny;
        if (deny) parts.push("denies opponent tendency +" + deny + " (picked " + t.picks + "/" + sample.games + ")");
      } else if (turn[1] === "pick" && ours) {
        var syn = synergyScore(c, allies), ctr = counterScore(c, enemies);
        score += syn + ctr;
        if (syn) parts.push("synergy/role coverage +" + syn);
        if (ctr) parts.push("counters enemy comp +" + ctr);
        var rolesCovered = {};
        allies.forEach(function (n) {
          var a = CHAMPIONS.filter(function (x) { return x.name === n; })[0];
          if (a) a.roles.forEach(function (r) { rolesCovered[r] = 1; });
        });
        if (c.roles.some(function (r) { return !rolesCovered[r]; })) {
          score += 5; parts.push("fills an uncovered role +5");
        }
        // Fearless economy: burning a flex pick early costs later games.
        if (c.roles.length > 1 && gamesLeft >= 2 && state.game === 1) {
          score -= 4; parts.push("flex pick saved for later Fearless games -4");
        }
      } else {
        // Predicting the opponent: rank by their tendency.
        var pred = Math.round(t.pickRate * 40 + t.firstPicks);
        score = pred;
        parts = ["opponent tendency " + pred + " (picked " + t.picks + "/" + sample.games +
                 ", first-picked " + t.firstPicks + ")"];
      }
      return { name: c.name, roles: c.roles, score: score, why: parts.join("; ") };
    }).sort(function (a, b) { return (b.score - a.score) || a.name.localeCompare(b.name); }).slice(0, limit || 5);
  }

  /* Live draft win probability: logistic over explained components. */
  function winProbability(state) {
    function team(names) {
      var power = 0, tags = {};
      names.forEach(function (n) {
        var c = CHAMPIONS.filter(function (x) { return x.name === n; })[0];
        if (!c) return;
        power += c.power;
        c.tags.forEach(function (t) { tags[t] = 1; });
      });
      var coverage = Object.keys(tags).length * 3;
      var engage = tags.engage ? 8 : 0;
      return { power: power, coverage: coverage, engage: engage, total: power + coverage + engage, picks: names.length };
    }
    var b = team(state.blue), r = team(state.red);
    if (!b.picks && !r.picks) return { blue: 0.5, detail: "no picks yet" };
    var diff = (b.total - r.total) / 80;
    var p = 1 / (1 + Math.exp(-diff));
    return { blue: Math.round(p * 1000) / 1000,
             detail: "blue comp score " + b.total + " vs red " + r.total +
                     " (power+tag coverage+engage), logistic scale 80" };
  }

  function traceHash(traces) {
    var s = JSON.stringify(traces), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(16).padStart(8, "0");
  }

  var api = { CHAMPIONS: CHAMPIONS, SAMPLE: SAMPLE, DRAFT_ORDER: DRAFT_ORDER,
              tendency: tendency, insights: insights, newSeries: newSeries,
              available: available, applyMove: applyMove, nextGame: nextGame,
              poolDepth: poolDepth, recommend: recommend,
              winProbability: winProbability, traceHash: traceHash };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.VeilDraft = api;
})(typeof window !== "undefined" ? window : globalThis);
