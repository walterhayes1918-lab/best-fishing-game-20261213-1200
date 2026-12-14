// Ablation: does "fish remember your lure colour" actually decide outcomes?
// Same bot, same pond, 4000 dusks x 10 casts. The bot sinks to a target depth
// band and snags what it meets. Only difference between arms: whether a
// species that has been caught/spooked by a lure colour avoids that colour.
//   node ablation.mjs
let seed = 1234567;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

const SPECIES = [
  { id: "sun", score: 40, depth: 0.15 }, { id: "per", score: 70, depth: 0.35 },
  { id: "tro", score: 120, depth: 0.57 }, { id: "cat", score: 200, depth: 0.77 },
  { id: "pik", score: 240, depth: 0.7 }, { id: "old", score: 900, depth: 0.9 },
];

function dusk({ memory, rotate }) {
  const remembered = {}; // speciesId -> Set of lure colours
  let score = 0, lure = 0;
  for (let cast = 0; cast < 10; cast++) {
    if (rotate) lure = cast % 3;             // fresh colour most casts
    const target = 0.2 + rnd() * 0.75;       // greed: how deep the bot sinks
    for (const sp of SPECIES) {
      if (Math.abs(sp.depth - target) > 0.22) continue;      // not in the band
      const knows = memory && remembered[sp.id]?.has(lure);
      const pSnag = knows ? 0.08 : 0.55;                     // remembered = dodges
      if (rnd() < pSnag) {
        score += sp.score;
        (remembered[sp.id] ??= new Set()).add(lure);         // it learns
      } else if (rnd() < 0.3) {
        (remembered[sp.id] ??= new Set()).add(lure);         // spooked: also learns
      }
    }
  }
  return score;
}

function run(label, opts) {
  seed = 1234567; // identical pond luck for every arm
  let total = 0; const N = 4000;
  for (let i = 0; i < N; i++) total += dusk(opts);
  console.log(label.padEnd(46), "mean score", (total / N).toFixed(1));
  return total / N;
}

const a = run("memory ON,  bot repeats one lure colour", { memory: true, rotate: false });
const b = run("memory ON,  bot rotates lure colours  ", { memory: true, rotate: true });
const c = run("memory OFF, bot repeats one lure colour", { memory: false, rotate: false });
console.log(
  "\nReading: with memory on, repeating a colour collapses to " + a.toFixed(0) +
  " vs rotating " + b.toFixed(0) + "; with memory off the same lazy bot scores " +
  c.toFixed(0) + ". The rule, not the bot, decides the dusk.");
