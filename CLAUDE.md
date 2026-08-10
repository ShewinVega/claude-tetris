# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Classic Tetris implemented in vanilla JavaScript with HTML5 Canvas. No dependencies, no build step, no `package.json`, no test suite. Three files: `index.html` (DOM/canvas), `style.css` (dark retro theme), `game.js` (all game logic, ~300 lines).

## Running

No install or build step. Open `index.html` directly in a browser, or serve statically:

```bash
npx serve .
# or
python3 -m http.server 8000
```

There is no lint, test, or build command configured for this project.

## Architecture (`game.js`)

Single global mutable state block (`board, current, next, score, lines, level, paused, gameOver, ...`) driven by a `requestAnimationFrame` loop — no classes, no modules, everything is top-level functions operating on shared state.

- **Board**: `ROWS × COLS` matrix; each cell is `0` (empty) or a color index `1–7` identifying which piece locked there.
- **Pieces**: each of the 7 standard tetrominoes is a square matrix in `PIECES`, cloned per-spawn in `randomPiece()`. Rotation (`rotateCW`) is a matrix transpose + row reversal — there's no separate rotation-state table (unlike SRS), just repeated 90° transforms applied to the current shape.
- **Collision** (`collide`): the single source of truth for both movement and rotation validity — checks bounds and overlap against `board`. Any new move type must route through it.
- **Wall kicks** (`tryRotate`): tries offsets `[0, -1, 1, -2, 2]` after rotating and keeps the first that doesn't collide. This is a simplified custom kick table, not full SRS.
- **Locking** (`lockPiece` → `merge` + `clearLines` + `spawn`): line clears scan bottom-up, splice completed rows out and unshift empty rows at top, then re-check the same index (`r++`) since rows shifted down.
- **Scoring**: `LINE_SCORES = [0, 100, 300, 500, 800]` × `level` on clear; hard drop adds `2` × cells dropped, soft drop adds `1` per row.
- **Level/speed**: level = `floor(lines / 10) + 1`; `dropInterval = max(100, 1000 - (level - 1) * 90)` ms.
- **Ghost piece** (`ghostY`): projects `current` straight down until collision, drawn via the same `drawBlock` at `alpha = 0.2`.
- **Game over**: detected in `spawn()` when the freshly-spawned piece already collides at its start position.

Tunable constants live at the top of `game.js`: `COLS`, `ROWS`, `BLOCK`, `COLORS`, `LINE_SCORES`, initial `dropInterval`. If `COLS`/`ROWS`/`BLOCK` change, the `<canvas id="board">` `width`/`height` in `index.html` must be updated to match (`COLS × BLOCK`, `ROWS × BLOCK`).
