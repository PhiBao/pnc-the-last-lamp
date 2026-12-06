# The Last Lamp

A short point-and-click story set in a lighthouse lamp room on a stormy night. Wren
the lamplighter has one night to light the beacon for the *Gray Heron* — with a brass
key, a tin of matches, and a bird who remembers everything she does.

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/PhiBao/pnc-the-last-lamp/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/PhiBao/pnc-the-last-lamp/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An entry in [make.fun](https://make.fun)'s *Make the best point and click game*
bounty. The game is plain static files under `game/` — no build step, no network
request, no library — and `main.ts` hands it in with its dossier.

## Run it

You need Node.js 22.18 or later.

    node serve.ts        # serves game/ at http://localhost:8080

Or open `game/index.html` in a desktop browser from any static file server.

## Hand it in

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

`out/` then holds `game/`, `screenshots/` and the `dossier.json` the judge reads.

## The game

* Click the locker, the great lamp and the window — each one is marked when the
  hotspot hints are on (press **H** to toggle them).
* Pick an item from the satchel (or press **1**, **2**, **3**) and click where it goes.
* **R** restarts. Three hotspots, two objects, one small puzzle, and a ship that
  needs a light.

## Layout

| path | what it is |
| --- | --- |
| `game/index.html` | the page a browser opens |
| `game/src/main.js` | boot, input and the frame loop |
| `game/src/state.js` | the story state, items, hotspots and dialogue |
| `game/src/scene.js` | paints the room back to front, and the hotspot hints |
| `game/src/room.js` | walls, floor, rug, storm window and sconce |
| `game/src/locker.js` | the green locker and its oil flask |
| `game/src/lamp.js` | the Fresnel lamp, reservoir and beam |
| `game/src/pip.js` | Pip, the storm petrel |
| `game/src/wren.js` | Wren, the lamplighter |
| `game/src/ui.js` | title, objective, dialogue, satchel and win card |
| `game/src/art.js` | painting helpers and item icons |
| `game/src/shots.js` | deterministic scenes for the screenshots |
| `main.ts` | the hand-in program (Node 22) |
| `vendor/makefun-game.ts` | the kit's dossier library, unchanged |

All art is drawn in code with the Canvas 2D API; the game is original, including
its names, characters and scene. MIT licensed.
