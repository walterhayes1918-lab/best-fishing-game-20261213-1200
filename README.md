# THE POND REMEMBERS

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/walterhayes1918-lab/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/walterhayes1918-lab/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

**Every cast teaches the fish where to fear you. Repeat your best spot and it dies.**

Most fishing games let you farm one magic hole forever. Here the pond keeps
a memory map: each cast writes a hotspot (amber dashed ring, *"THEY
REMEMBER"*), fish steer away from remembered water, inspect lures there and
refuse them, and bite far less. Your counterplay is the whole game:

- **Rotate fresh water** — the aim reticle reads the memory under it
  (*fresh / familiar / REMEMBERED*) before you commit a cast.
- **Land softly** — charge power into the green sweet spot (it moves with
  distance) for a splash the pond barely remembers; overpower it and the
  crash writes a deep memory and spooks everything nearby.
- **Throw pebble lies** (F, 3 per game) — a decoy hotspot teaches the fish
  a false habit and herds them out of water you want to protect… or into
  water you are about to fish.
- **Mind the ecology** — catch a pike and prey boom into the shallows;
  thin the prey and the pike grow bold and hunt wider. Keep the pond
  balanced and calm, and something golden rises: the Golden Koi only
  appears in a balanced pond.

## How to play

- **Goal:** 12 casts. Fill the 5-species field journal (Sunfish in the
  shallows, Perch mid-water, Trout in the cold deep, Pike the predator,
  Golden Koi) and score for an S/A/B/C dusk rating.
- **Aim** with the mouse, **hold** to charge, **release** to cast.
- When the red **!** pops, click or press SPACE instantly to hook.
- **Fight:** hold to reel, release when tension runs hot — keep the needle
  in the green through the surges; red snaps the line, slack shakes it free.
  A lost fish remembers that spot twice as hard.
- **F** pebble decoy · **R** restart · **M** mute.

## Run locally

One self-contained HTML file, zero dependencies, plays offline.

```sh
python3 -m http.server 8000
# then open http://localhost:8000/game/
```

`?seed=N` for a reproducible pond. Frozen screenshot states:
`?seed=7&shot=title|cast|fight|win`.

## Screenshots

| | |
|---|---|
| ![Title](screenshots/01-title.jpg) | ![Side-view pond: aiming at fresh water beside a THEY REMEMBER ring](screenshots/02-cast.jpg) |
| ![Pike surging on the line, tension needle in the green](screenshots/03-fight.jpg) | ![Dusk rating, full journal](screenshots/04-win.jpg) |

## Does the mechanism actually matter? (ablation)

`node ablation.mjs` — same bot, same pond, 600 sessions × 12 casts, only
the memory rule toggles:

- Memory **off**, bot repeats its best spot: **9.94/12 caught, score 984**.
- Memory **on**, same bot: **1.16/12 caught, score 115** — the spot dies.
- Memory **on**, bot rotates to fresh water: **5.44/12, score 486**
  (+324% over repeating, +32% over random casting).

Removing the deciding rule restores the degenerate strategy; keeping it
changes both outcomes and what good play even is. That is the game.

A blind self-play bot (freshest-water aim, soft casts, perfect hook/reel)
finishes seeds 3/11/42 with journals 5/5, 4/5, 4/5 — winnable, and the
journal, not raw score, is the hard part.

## Tech

- `game/index.html` — the whole game: seeded fish ecology (depth homes,
  predator-prey steering, memory avoidance), Gaussian memory map, canvas
  art (side-view dawn pond cross-section: big foreground angler, depth
  zones, five large marked species, memory rings with watching eyes),
  synthesised WebAudio. No network, no assets, no audio files.
- `main.ts` — make.fun entry: copies `game/` + `screenshots/` to the output
  directory and builds `dossier.json` via `vendor/makefun-game.ts`.
- `ablation.mjs` — headless mechanism ablation above.
