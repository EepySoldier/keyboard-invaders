# Keyboard invaders

Words fall from the top of the screen. Type them before they reach the bottom. The longer you survive, the faster and harder it gets.

Live here: https://keyboard-invaders.vercel.app/

<img width="1493" height="884" alt="image" src="https://github.com/user-attachments/assets/2def5b6c-8c86-4802-bc9b-c88b8d3f89b7" />

<img width="1309" height="834" alt="image" src="https://github.com/user-attachments/assets/938c76a2-a16c-41b6-ae78-38a1be1530b1" />

<img width="725" height="397" alt="image" src="https://github.com/user-attachments/assets/6def99ec-6ec8-4b8e-b6c6-9ff435a1ee82" />

<img width="1229" height="776" alt="image" src="https://github.com/user-attachments/assets/fbba6672-b8df-414f-9a24-31cfd987ac23" />

## Features

- type a word to destroy it, no Enter needed, it's removed as soon as it matches
- the typing field turns red and shakes when what you typed doesn't match any word on the board
- a word that reaches the bottom costs health equal to its length, and the game ends at 0
- score is the length of every word you destroy
- words get longer and spawn faster over time (three word lists: easy, medium, hard)
- run timer in the HUD
- pause with `Esc` (the board blurs and everything freezes), restart with `R` while paused
- game over screen with the final score and a "Try again" button
- the game window always keeps its aspect ratio and the text scales with it, so it looks the same at any size

## Stack

React 19, TypeScript, Tailwind 4

## Running locally

```bash
git clone https://github.com/EepySoldier/keyboard-invaders.git
cd keyboard-invaders
npm install
npm run dev
```

## Technical decisions

- **Falling is done in CSS, not JS**: each word is animated with a CSS keyframe, so React doesn't re-render 60 times a second. The `animationend` event tells the game that a word reached the bottom
- **Pausing is one CSS rule**: `animation-play-state: paused` freezes every word in place, and because a paused animation never ends, no word can hit the bottom during a pause
- **Logic split into small hooks**: `useEnemies` (spawning, removing, difficulty), `useTypedWord` (keyboard input), `useRunTimer` (time), and the components only display state
- **Difficulty as a pure function**: `getDifficultyWeights` turns progress (0 to 1) into the chances of picking an easy, medium or hard word, shifting from easy to medium to hard over 150 spawned words. The spawn interval shrinks from 2.4 s to 1 s at the same time
- **`useEffectEvent` for keyboard listeners**: the `keydown` listeners are registered once, but always read the latest state, so there are no stale values and no re-subscribing on every keystroke
- **Timer adds up real elapsed time**: instead of counting "+1 per tick" it adds the actual time between ticks, so throttled background tabs don't skew the result, and it only runs while the game is active
- **"Wrong" state is derived, not stored**: the typed text counts as wrong when no word on the board starts with it, computed straight from the typed word and the enemies list, so it can't get out of sync
- **Fixed aspect ratio with em-based sizing**: the window width is limited by both viewport width and height, and the base font size is derived from it, so every size inside the game is in `em` and scales together

<img width="648" height="541" alt="image" src="https://github.com/user-attachments/assets/963e98e0-8e63-434d-b325-c87261ad5113" />
