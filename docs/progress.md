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

## Last changes (1 January 2027)

- New drawings: the human chain with arms that reach for each other, the red dog in four directions, the hermit, the stall keeper, Jamie's bottle, three different bowls and what they rest on, Jamie who walks with the bowl in his hands.
- At the last table there are also Napo and Andrea Borruso.
- Right sizes: the mayor, the pot of polenta in Piazza Fiera.
- Much lighter to open (see below).

## To do

1. Play on a real phone with the sound on. A program has played the whole story without stopping (see Tests), but it does not hear, and it does not judge.
2. Replace the backgrounds that come from Google with photographs by the author (list in [image-sources.md](image-sources.md)).
3. Written permissions: the licence of the Castle for the drawn rooms, Trentino Trasporti, TrentoToday.
4. The bookseller and Andrea Borruso must see their lines at the last table, `t3d` and `t3e`.

## Tests

- `node --test tests/*.mjs`: the ring of Piazza Fiera, the labels of the notebook.
- `tests/play-through.py`: plays the whole story by itself, from the start to the credits, on a computer or a phone screen, and says where it stops.

What the first play-through found, and is corrected:
- walking to a person who in the meantime has nothing more to say stopped the game for good;
- two changes of place at the same moment (a tap on an exit just before the end of a chapter) left the game in the dark;
- a picture that failed to arrive once was awaited for ever.

## Weight and speed

Measured on a 390 x 700 screen: drawing one frame takes about 0.3 ms of script, so the drawing code was left as it is. The weight was in the downloads: the game fetched every place at the start (65 MB, 690 files) and never let a picture go (about 1.2 GB if all were decoded).
Now `Scene.ahead` fetches the next three places only, and drops what has not been seen for two minutes: 10 MB at the start, 295 MB at most after walking through all 91 places. If a place is slow to arrive, the dark says "Un attimo...". Six heavy plates were saved again at quality 84.

Second round, same day. On a slow phone (4 times slower processor, 10 Mbit/s) the button to start the game appears after 3.4 seconds instead of 5.5: only the first two pictures of the opening are awaited, and the others come while one reads (`openingRest`). 64 sheets saved without loss are now at quality 92 with exact edges: 4.9 MB less. A place hidden by a picture on the whole screen is no longer painted (`Scene.covered`). No function of the game is unused; four dead texts and one written twice were taken away.

No React: the game is a canvas redrawn 60 times a second, and React manages page elements, which here are few (dialogue box, notebook, menu).
