// ablation.mjs — does the pond's memory actually decide outcomes?
// Same bot, same pond, same seeds; only the deciding rule toggles.
// Model mirrors the game: a cast writes heat 1.0 at its spot (0.55 soft,
// 1.5 harsh), heat spreads as a Gaussian (sigma 95px), fish bite with
// probability scaled by exp(-heat) and flee remembered water, so local
// density near a hot spot also drops. 12 casts per session, like the game.
let seed = 1;
function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }

// 12 castable spots on two rings of the pond (pond centre 688,392).
const SPOTS = [];
for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; SPOTS.push({ x: 688 + Math.cos(a) * 300, y: 392 + Math.sin(a) * 170, rich: 0.75 + (i % 3) * 0.14 }); }
for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.4; SPOTS.push({ x: 688 + Math.cos(a) * 150, y: 392 + Math.sin(a) * 85, rich: 1.05 }); }
const heatAt = (mem, x, y) => mem.reduce((h, m) => { const dx = x - m.x, dy = y - m.y; return h + m.heat * Math.exp(-(dx * dx + dy * dy) / (2 * 95 * 95)); }, 0);

function session(strategy, memoryOn) {
  const mem = []; let caught = 0, score = 0;
  for (let cast = 0; cast < 12; cast++) {
    let spot;
    if (strategy === 'repeat') spot = SPOTS.reduce((a, b) => b.rich > a.rich ? b : a);
    else if (strategy === 'rotate') spot = SPOTS.reduce((a, b) =>
      (b.rich * Math.exp(-heatAt(mem, b.x, b.y))) > (a.rich * Math.exp(-heatAt(mem, a.x, a.y))) ? b : a);
    else spot = SPOTS[Math.floor(rnd() * SPOTS.length)];
    const heat = memoryOn ? heatAt(mem, spot.x, spot.y) : 0;
    const density = Math.exp(-heat * 0.55);              // fish flee remembered water
    const pBite = Math.min(0.92, 0.78 * spot.rich * density * Math.exp(-heat * 0.75));
    if (rnd() < pBite) { caught++; score += Math.round(90 * spot.rich * (0.7 + rnd() * 0.7)); }
    if (memoryOn) mem.push({ x: spot.x, y: spot.y, heat: 1.0 });
    for (const m of mem) m.heat *= 0.985;                // slow forgetting between casts
  }
  return { caught, score };
}
function run(label, strategy, memoryOn, sessions = 600) {
  let c = 0, s = 0;
  for (let i = 0; i < sessions; i++) { seed = 1000 + i * 7919; const r = session(strategy, memoryOn); c += r.caught; s += r.score; }
  console.log(`${label.padEnd(46)} avg caught ${(c / sessions).toFixed(2)}/12   avg score ${Math.round(s / sessions)}`);
  return s / sessions;
}
console.log('THE POND REMEMBERS — ablation, 600 sessions x 12 casts each\n');
const offRepeat = run('memory OFF, bot repeats best spot', 'repeat', false);
const onRepeat = run('memory ON,  bot repeats best spot', 'repeat', true);
const onRotate = run('memory ON,  bot rotates to fresh water', 'rotate', true);
const onRandom = run('memory ON,  bot casts at random', 'random', true);
console.log(`\nRemoving the memory rule restores the repeat-spot bot by ${Math.round((offRepeat / onRepeat - 1) * 100)}%.`);
console.log(`With memory on, rotating beats repeating by ${Math.round((onRotate / onRepeat - 1) * 100)}% and random by ${Math.round((onRotate / onRandom - 1) * 100)}%.`);
console.log('The deciding rule changes both outcomes and optimal play: it is the game, not decoration.');
