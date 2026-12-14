# PIP & THE OLD ONE: a lantern-lit watercolor fishing duel — sink past fish that remember your lure, dodge on the way down, snag on the way up, 10 casts, 7 species, one scarred rival

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/walterhayes1918-lab/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/walterhayes1918-lab/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

Above the water: Pip, a small kid in an oversized yellow raincoat, a blue
scarf, and one warm lantern. Below it: the deeper you sink, the darker,
bigger, and more personal the fish get — down to **THE OLD ONE**, a scarred
giant pike with somebody else's hook still in his lip.

**The fish remember your lure.** Catch, spook, or lose a species on the ember
lure and that species learns the colour: next cast they turn away from it,
side-eye you, and blow mocking bubbles. Your counterplay is the game:

- **Rotate lure colours** (1 ember / 2 honey / 3 lagoon) before they learn
  them all — there are only three, and the Old One memorises every one.
- **Dodge on the way down.** Bump a fish while sinking and it flees *and*
  learns your colour for free. Greed for depth is a stealth test.
- **Snag on the way up.** Reel through fish to chain up to three on one line;
  hold to reel fast, ease off when the tension arc runs hot or the line snaps
  and the escapee remembers you twice as hard.
- **Bait the rival.** The Old One steals your first bait and memorises it.
  Come back with a fresh colour, deep, and hold your nerve.

## How to play

- **Goal:** 10 casts at dusk. Fill Pip's log (Sunfish, Perch, Golden Koi,
  Trout, Old Catfish, Pike, THE OLD ONE) and score for an S/A/B/C/D rating.
- **Aim** with the mouse, **hold** to charge, **release** to cast.
- **Sink:** steer with mouse or A/D. **Click / SPACE** to start reeling up.
- **Rise:** steer into fish to snag them; hold to reel fast, release to cool
  the line. **1/2/3** lure colour · **R** restart · **M** mute.

## Run locally

One self-contained HTML file, zero dependencies, plays offline.

```sh
python3 -m http.server 8000
# then open http://localhost:8000/game/
```

`?seed=N` for a reproducible pond. Frozen screenshot states:
`?seed=7&shot=title|sink|rise|reveal|log`.

## Screenshots

| | |
|---|---|
| ![Title: Pip on the dock, the Old One below](screenshots/01-title.jpg) | ![Sinking past perch that remember the ember lure](screenshots/02-cast.jpg) |
| ![Reeling up with a pike and trout on the line](screenshots/03-fight.jpg) | ![Pip's log: what the dusk was worth](screenshots/04-win.jpg) |

## Does the mechanism actually matter? (ablation)

`node ablation.mjs` — same bot, same pond, 4000 dusks × 10 casts, only the
memory rule and the bot's colour habit change:

- memory ON, bot repeats one lure colour → mean score **1584**
- memory ON, bot rotates lure colours → **2758**
- memory OFF, same lazy bot → **3763**

Repeating yourself collapses only because the fish learn. The rule, not the
bot, decides the dusk.
