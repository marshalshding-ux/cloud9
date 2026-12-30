const assert = require("assert");
const V = require("../draft.js");

// Tendency evidence carries sample size
const sej = V.tendency("Sejuani");
assert.strictEqual(sej.picks, 28);
assert.ok(Math.abs(sej.pickRate - 0.7) < 1e-9);
assert.ok(V.insights()[0].text.includes("/40 games"));

// Full draft completes in 20 legal moves
let s = V.newSeries();
for (let i = 0; i < 20; i++) {
  const rec = V.recommend(s)[0];
  assert.ok(rec && rec.why.length > 0, "recommendation explains itself");
  assert.strictEqual(V.applyMove(s, rec.name).ok, true);
}
assert.strictEqual(s.blue.length, 5);
assert.strictEqual(s.red.length, 5);
assert.strictEqual(s.bans.length, 10);

// Fearless: game-1 picks lock out in game 2, bans do not
const picked = s.blue.concat(s.red);
const banned = s.bans.slice();
V.nextGame(s);
assert.strictEqual(s.game, 2);
const avail = V.available(s).map(c => c.name);
picked.forEach(n => assert.ok(!avail.includes(n), n + " fearless-locked"));
banned.forEach(n => assert.ok(avail.includes(n), n + " ban returns next game"));
assert.strictEqual(V.applyMove(s, picked[0]).ok, false);

// Win probability is bounded and moves with picks
let s2 = V.newSeries();
assert.strictEqual(V.winProbability(s2).blue, 0.5);
V.applyMove(s2, "Sejuani"); V.applyMove(s2, "Ahri"); V.applyMove(s2, "Ashe");
V.applyMove(s2, "Aatrox"); V.applyMove(s2, "Rakan"); V.applyMove(s2, "Kai'Sa");
V.applyMove(s2, "Vi"); // blue first pick
const w = V.winProbability(s2);
assert.ok(w.blue > 0.5 && w.blue < 1, "blue ahead after first pick: " + w.blue);

// Ban recommendation targets the biggest tendency first
let s3 = V.newSeries();
assert.strictEqual(V.recommend(s3)[0].name, "Sejuani");

// Trace hash is stable
assert.strictEqual(V.traceHash(s.traces), V.traceHash(s.traces));
// Recommendation order is deterministic: score desc, then name asc on ties
const ranked = V.recommend(V.newSeries(), V.SAMPLE, 30);
for (let i = 1; i < ranked.length; i++) {
  assert.ok(ranked[i - 1].score > ranked[i].score ||
    (ranked[i - 1].score === ranked[i].score &&
     ranked[i - 1].name.localeCompare(ranked[i].name) <= 0),
    "deterministic tie-break at " + i);
}
console.log("all VeilDraft tests passed");
