# Postcard Pairs — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/joylouise/postcard-pairs-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/joylouise/postcard-pairs-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game built for the
[make.fun](https://make.fun) bounty
["Make the best spot the difference game"](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
Six illustrated postcards — a sunset harbour, a morning market, a bakery
window, a mountain station, a glasshouse garden and an observatory hill —
each printed twice, almost. Find all **51 differences** hiding in plain sight.

![Lantern Harbor, mid-hunt: four differences ringed, three still hiding](screenshots/1-cover.jpg)

## How to play

- **Click or tap either postcard** to ring a difference. Found differences are
  marked on both pictures, the counter drops, and the checklist fills in.
- **Hover** for a magnifier lens. **Arrow keys + Enter** hunt by keyboard
  (Tab switches postcard, Shift moves finely).
- **H** spends one of three hints per postcard — golden rings pulse around a
  hiding difference. **P** pauses, **M** mutes.
- Wrong clicks cost score; quick finds build a combo. Beat the par time,
  earn up to three stars per postcard, and clear the whole set.

Every scene is painted procedurally on canvas at runtime — no image assets,
no network requests, no build step. Sounds are synthesized with WebAudio.

## Run it

```sh
node serve.ts          # serves game/ at http://localhost:8080
```

Or open `game/index.html` through any static file server. Node 22.18+.

Hand in / build the dossier exactly as the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library
(`vendor/makefun-game.ts`, unchanged from the kit).

## Layout

| Path | What it does |
| --- | --- |
| `game/index.html`, `game/style.css` | Page shell and paper-and-ink frame |
| `game/src/main.js` | App shell: screens, HUD, overlays, progress |
| `game/src/state.js` | Pure rules: guessing, hints, score, stars |
| `game/src/scenes-harbor-market-bakery.js` | Painters + differences, postcards 1–3 |
| `game/src/scenes-station-garden-observatory.js` | Painters + differences, postcards 4–6 |
| `game/src/paint-kit.js` | Reusable flat-illustration shapes |
| `game/src/render.js` | Markers, particles, hint pulse, magnifier |
| `game/src/input.js` | Pointer picking and keyboard reticle |
| `game/src/audio.js` | WebAudio synth chimes and fanfares |
| `game/src/shots.js` | Deterministic screenshot setups (`?shot=cover` …) |
| `screenshots/` | Four real renders of the game (cover first) |
| `main.ts`, `serve.ts` | Hand-in program and local preview server |

## License

MIT — see [LICENSE](LICENSE).
