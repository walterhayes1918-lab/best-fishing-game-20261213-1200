# Sunny Whiskers

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/walterhayes1918-lab/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/walterhayes1918-lab/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

On a sunny pier, Miso the cat invites visible fish in crystal-clear water up
one by one — every catch is a big sunny reveal worth collecting.

Ten casts, one sunny day. The water is clear, so you can see every fish
before you cast: goldfish and tangs drift in the shallows, puffers and
mackerel cruise the middle, a harbour bass lurks deep, and somewhere near
the sandy bottom a golden koi glimmers. Chain up to three fish on one line,
then watch the catch pop into a sunburst reveal and stamp itself into
Miso's fishing journal.

## The hook: fish remember your lure colour

Your lure comes in three colours — Berry, Lemon and Mint. A species you
catch or spook with a colour **remembers it**: next time that colour drifts
near, they turn tail and flee, thought bubble and all (colour dot + "!").
Switch to a fresh colour and the same fish get curious again, nosing
toward the lure. Rotating colours is how you keep the whole pier biting —
and how you ever get close to the koi.

## How to play

- **Cast** — hold click / SPACE to charge power, release to cast.
- **Sink** — steer the lure with the mouse or A/D / arrow keys. Bumping a
  fish while sinking spooks it (and teaches it your colour!).
- **Reel** — click / SPACE to reel in. Steer into fish to snag them, chain
  up to 3; hooked fish surge and shake the line.
- **Lure colour** — click the pills bottom-left or press 1 / 2 / 3.
- After 10 casts, Miso's journal shows your species, coins and grade.

## Running it

Static files, no build step, no network requests. Serve `game/` with any
static HTTP server and open `index.html` in desktop Chrome. `main.ts`
hands the entry in: it copies `game/` and `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` via the
kit's `buildDossier`.

## Credits

Game design, code and layout by the author. The painted pier background,
Miso the cat and the six fish were generated with an image model for this
entry and composited/cut out locally; fonts are Poppins ExtraBold and
Nunito (SIL Open Font License), bundled under `game/assets/`.
