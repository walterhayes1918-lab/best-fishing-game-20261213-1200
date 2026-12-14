// Ablation: does lure-colour memory change outcomes?
// Same seeded simulation, same player policy (always fish the Berry lure,
// steer the sinking lure toward the nearest fish, reel through the school).
// Memory ON: a species caught/spooked by Berry flees Berry afterwards.
// Memory OFF: fish never learn. If the hook is real, ON catches far fewer
// fish with a lazy single-colour policy — forcing colour rotation.
let seed = 1;
function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
const SPECIES = ['goldfish', 'tang', 'puffer', 'mackerel', 'bass', 'koi'];
const WEIGHTS = [30, 26, 18, 14, 9, 3];
function pickSpecies() {
  let r = rnd() * 100;
  for (let i = 0; i < 6; i++) { r -= WEIGHTS[i]; if (r <= 0) return SPECIES[i]; }
  return SPECIES[0];
}
function simulate(memoryOn, days) {
  let totalCaught = 0, totalCasts = 0, speciesSeen = new Set();
  for (let day = 0; day < days; day++) {
    const memory = {};                       // species -> remembered colours
    let fish = Array.from({ length: 12 }, () => ({ sp: pickSpecies(), x: 560 + rnd() * 650, y: 470 + rnd() * 210 }));
    for (let cast = 0; cast < 10; cast++) {
      totalCasts++;
      const colour = 0;                      // lazy policy: never switch from Berry
      let lure = { x: 640 + rnd() * 480, y: 426 };
      // sink phase: steer toward nearest fish, bump = spook
      for (let step = 0; step < 90 && lure.y < 680; step++) {
        let near = null, nd = 1e9;
        for (const f of fish) { const d = Math.hypot(f.x - lure.x, f.y - lure.y); if (d < nd) { nd = d; near = f; } }
        if (near) lure.x += Math.sign(near.x - lure.x) * Math.min(4, Math.abs(near.x - lure.x));
        lure.y += 3;
        for (const f of fish) {
          const d = Math.hypot(f.x - lure.x, f.y - lure.y);
          const wary = memoryOn && memory[f.sp] && memory[f.sp].has(colour);
          if (wary && d < 200) f.x += (f.x < lure.x ? -1 : 1) * 5.5;      // flee remembered colour
          else if (!wary && d < 210 && d > 64) f.x += Math.sign(lure.x - f.x) * 3; // curious
          if (d < 44) {                                                  // bumped: spooked
            f.x += (f.x < lure.x ? -1 : 1) * 120;
            if (memoryOn) (memory[f.sp] ??= new Set()).add(colour);
          }
          f.x = Math.max(505, Math.min(1235, f.x));
        }
      }
      // reel phase: rise, snag up to 3 within reach
      const hooked = [];
      while (lure.y > 428) {
        lure.y -= 7;
        for (const f of [...fish]) {
          const wary = memoryOn && memory[f.sp] && memory[f.sp].has(colour);
          if (wary && Math.hypot(f.x - lure.x, f.y - lure.y) < 200)
            f.x = Math.max(505, Math.min(1235, f.x + (f.x < lure.x ? -1 : 1) * 5.5));
          if (hooked.length < 3 && Math.hypot(f.x - lure.x, f.y - lure.y) < 56) {
            hooked.push(f); fish = fish.filter(x => x !== f);
          }
        }
      }
      for (const f of hooked) {
        totalCaught++; speciesSeen.add(f.sp);
        if (memoryOn) (memory[f.sp] ??= new Set()).add(colour);
      }
      while (fish.length < 12) fish.push({ sp: pickSpecies(), x: 560 + rnd() * 650, y: 470 + rnd() * 210 });
    }
  }
  return { caught: totalCaught, casts: totalCasts, perCast: totalCaught / totalCasts, species: speciesSeen.size };
}
seed = 424242; const off = simulate(false, 300);
seed = 424242; const on = simulate(true, 300);
console.log('Same seed, same lazy single-colour (Berry-only) policy, 300 days x 10 casts:');
console.log(`  memory OFF: ${off.caught} fish / ${off.casts} casts = ${off.perCast.toFixed(2)} per cast, ${off.species}/6 species`);
console.log(`  memory ON : ${on.caught} fish / ${on.casts} casts = ${on.perCast.toFixed(2)} per cast, ${on.species}/6 species`);
console.log(`  -> lure memory cuts the lazy policy's catch by ${(100 * (1 - on.perCast / off.perCast)).toFixed(0)}%; rotating colours is required to keep fish biting.`);
