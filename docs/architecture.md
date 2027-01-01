# Architecture

How the game is made, on 1 January 2027. Plain JavaScript drawn on one canvas, no libraries and no build: what is in `docs/` is what GitHub Pages publishes at <https://sdtridentum.it>.

## The idea in short

- The world is 960 x 540. A plate (background) is usually 1600 x 900, so world = plate x 0.6.
- A **place** is an entry of `PLACES`: its plate, where one can walk, the people (`actors`), the exits, the pictures it needs (`also`).
- `go(place, caption, start)` changes place. `scene` draws it at every frame.
- The state of the game is one object, `G`. `set({ ... })` changes it and saves it.
- The texts are in `TEXT`, each `[Italian, English]`; `t("key")` gives the one of the chosen language.

## Order of the files

`docs/index.html` loads the scripts one after the other, and the order matters: later files add places, texts and notes to the objects of the earlier ones. `start.js` is the last.

| What | Files in `docs/js` |
|---|---|
| Engine: walking, drawing, loading | `scene.js`, `start.js`, `visit.js` |
| People and what they say by chance | `people.js`, `chatter.js`, `birds.js` |
| Sound, all synthesized | `sound.js`, `music.js`, `soundscape.js`, `games.js` |
| Notebook, map, menu, saves, credits | `notebook.js`, `truth.js`, `map.js`, `about.js`, `privacy.js` |
| Used in more chapters | `crock.js` (the bowls), `clash.js`, `foes.js`, `stairs.js`, `hill.js` |
| Chapter 1 and the opening | `text-chapter-1.js`, `chapter-1.js`, `bowl.js`, `bell.js`, `chase.js`, `unmask.js`, `ring.js`, `chain.js`, `pull.js`, `choice.js`, `call.js`, `ride.js` |
| Chapter 2 | `text-chapter-2.js`, `chapter-2.js`, `povo.js`, `andrea.js`, `bugs.js`, `gorge.js`, `cornicchio.js`, `orsola.js`, `minos.js`, `labyrinth.js`, `pact.js`, `bed.js`, `fires.js` |
| Chapter 3 | `water.js`, `chapter-3.js`, `books.js`, `shelf.js`, `boxes.js`, `procession.js`, `finale.js` |
| Chapter 4 and the ending | `castle.js`, `march.js`, `sardagna.js`, `table.js` |

The first lines of each file say what it does.

## Drawing and dialogue

- `UI.say([["jamie", "key"], ...], done)`: dialogue. `UI.ask(...)`: a choice. `panel("name")`: a page of the menu.
- `scene.closeup = (x, vw, vh) => ...`: a close view that covers the place. `scene.full = { src, from }`: one picture on the whole screen.
- `NEAR` chooses the face of the large portrait for a line, `MOOD` the one of Jamie and Alice.
- `Hands.open(game)` and `Hands.shut(game)`: a small game receives the fingers, the mouse and the keys.
- On a computer and on a phone the height of the view changes a lot: sizes are parts of `vh`, never fixed numbers.

## Pictures

- **Plates**: `assets/plates`, WebP, quality 84 or more.
- **People**: `assets/sprites/people/<name>.webp`, 384 x 800, 3 columns (still, step, step) and 4 rows (front, back, left, right). Registered in `PEOPLE`.
- **Portraits**: `<name>-talk.webp`, 1160 x 1050, eight faces: calm, two speaking, eyes closed, and four moods. Small ones: `face-<name>.webp`.
- **The dog**: `dog-<direction>-<1..4>.webp`.
- The pictures arrive on a magenta or green background and are cut by the scripts in `prototypes/*.py`, never by hand: the script is the record of what was changed.

## Loading

When a place opens, `Scene.ahead` fetches the next three. Pictures not seen for two minutes are let go. Before the first tap only the first two pictures of the opening are awaited (`PLATFORM.first`, `openingRest`).

Sheets and portraits are saved at quality 90 or more with exact edges (`alpha_quality=100`), never without loss: they weigh three times as much and look the same.

## Notes of the notebook

A note needs: its text (`n...`, both languages), its source, and its letters in `truth.js`, one for each sentence: `F` real fact, `L` legend of Trentino, `G` fiction for the game, `M` Greek myth. The test fails if something is missing or if Italian and English do not match.

## To add a place

1. The plate in `assets/plates`, and its origin in [image-sources.md](image-sources.md).
2. The entry in `PLACES`, in the file of its chapter, with a way back.
3. Name, texts and notes in both languages. Keys must not be used twice: the last one wins, in silence.
4. A name in `visit.js`, to open it with `?scena=`.
5. Look at it at 1280 x 720 and 390 x 700.

## Saves and privacy

Everything is in `localStorage`, under keys that start with `sd-tridentum`. Up to three moments can be kept, and a game can be saved to a file and opened elsewhere. No cookies and no requests to other sites.

## Not part of the game

`prototypes/*.py` are the scripts that cut and corrected the pictures: the record of what was changed. `docs/chapter-1.html` only sends old links to the game. The first experiments (pages and code of 2026) were taken away on 1 January 2027: they are in the history of the repository.
