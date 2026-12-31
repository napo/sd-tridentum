# Progress

State on 1 January 2027: **the story can be played to its end**. The history of the work is in the commits.

## Playable

Every scene can be opened by itself with `?scena=` (list in `js/visit.js`).

- **Opening and chapter 1**: Nova Trento, flight and train, station, Piazza Dante, Via Belenzani, the Eagle Fountain, the chase, Piazza Fiera and the human chain, the ride to the Fersina.
- **Chapter 2**: Fersina, Mesiano, Povo with MAIA and her silkworms, the gorge of Ponte Alto, Ponte Cornicchio, Orsola, the night walk, Minos, the labyrinth, the Minotaur, the canal, the pact, Torre Vanga, the fireworks of San Vigilio.
- **Chapter 3**: free bottles, the bookshop, Palazzo Galasso, the walk by night, the oath, the remarks, the last box.
- **Chapter 4**: the Castle and the leaflet, the walkway, the room of the Months, the run with the umbrella, the door of Torre Verde, the room of March, the cable car, the call from Sardagna. 
- **The ending**: the table in Piazza Duomo.
- Notebook with clues, stories and guide, every part labelled as fact, legend or fiction. Map, saves, credits, privacy page.

## To do

1. Play everything from the beginning to the end in one go, on a real phone too.
2. Answers from outside: [facts-to-check.md](facts-to-check.md).
3. Replace the backgrounds that come from Google with photographs by the author (list in [image-sources.md](image-sources.md)).
4. The three last kits (chain and dog, hermit and stall keeper, bottle) are in the game since 1 January 2027. Waiting for the author: his own line at the last table (now `t3f`, a line he already had).
5. Play chapter 2 from beginning to end in one go; try a real phone; listen to all the sounds.
6. Lighter images: about 15 MB in `docs/assets` seem unused. Show the list to the author before deleting.

## Tests

`node --test tests/*.mjs`: the ring of Piazza Fiera, the labels of the notebook.

## Weight and speed (1 January 2027)
Measured on a 390 x 700 screen: drawing one frame takes about 0.3 ms of script, so the drawing code was left as it is. The weight was in the downloads: the game fetched every place at the start (65 MB, 690 files) and never let a picture go (about 1.2 GB if all were decoded).
Now `Scene.ahead` fetches the next three places only, and drops what has not been seen for two minutes: 10 MB at the start, 295 MB at most after walking through all 91 places. If a place is slow to arrive, the dark says "Un attimo...". Six heavy plates were saved again at quality 84.
No React: the game is a canvas redrawn 60 times a second, and React manages page elements, which here are few (dialogue box, notebook, menu).
