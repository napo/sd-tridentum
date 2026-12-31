# Progress

## Done so far

- Story, cast and storyboard: Jamie Spring Montibeller from Nova Trento,
  Alice Thomasi, the Salvanèl, Anguane/Vivane, Bregostane, and a Magnate
  who sells the water before he has it. Message:
  breaking a pact hurts, everyone must do their part. Currency: fiorini
  delle Vigiliane.
- Playable Piazza Duomo vertical slice from real photos, with clean zoom
  plates and dynamic sprites (Neptune fountain with jets, Eagle fountain).
- On-foot routes Piazza Duomo to Piazza Fiera and back, stage by stage
  from real photos, characters seen from behind walking on the road,
  proportions from doors and bollards, occlusions on real objects.
- Vivane portelle: several variants from real Trento entrances and
  palazzi, opening on click exactly where drawn.
- Fersina: green spiaggetta with staircase, bicycle arrival following a
  hand-drawn route measured pixel by pixel, side-view cyclists on the
  bridge then frontal, same size; Alice descends frontally and places her
  water sensor in the awkward expert spot, further south in the current.
- UNITN Mesiano: aerial arrival, university palace with dome, entrance,
  classroom with the water-probe diagram on screen, professor behind the
  desk and students to talk to; Trentino bus (white, green/yellow
  mountains) with Alice aboard at normal size, eight-orientation sprite
  following the road curves; arrival from the right, bus stops and leaves
  to the left, Alice seen from behind walks through the open gate.
- Design rules: clean plates only, people and zoom figures are animated
  engine sprites never baked in; landmarks clickable with reusable zoom;
  real places from reference photos, no invented detail; preview first,
  push only after approval.
- Chapter 3, playable from the end of chapter 2 to its finale (`js/water.js`, `js/chapter-3.js`, `js/boxes.js`, `js/finale.js`): free
  bottles, bookshop, palace, remarks, oath at the Eagle Fountain, Casa dell'acqua, the last box with a missing March.

## Still to do

- Reference photos and plates: Buonconsiglio and Torre Aquila (outside,
  climb, Cycle of the Months room), Monte Calisio mine entrance and
  gallery, Torre Vanga, Torre Verde / Piedicastello / Ponte San Lorenzo.
- Judge and finish: Piazza Fiera playable scene and Disfida sprites,
  Via Belenzani plates and walk, Piazza Dante, Nova Trento bench sprites
  (bus postponed), station plates.
- Correct the comic booklet: real Piazza Fiera, real costumes, Nova
  Trento and station from photos, Via Belenzani, Mesiano.
- Upload binary sprites and the travel prototype (connector size limits).
- Set up the definitive Rust + React project and integrate the scenes
  into one playable game, only after explicit go-ahead.

## Update 2026-12-26

- Buonconsiglio plates: exterior with Torre Augusta (round) and Torre
  Aquila (square, park side), entrance, Cortile dei Leoni, park pergola,
  wall walk, corridor, spiral stair, Cycle of the Months room.
- Monte Calisio: canopa entrance, silver gallery, Canopa delle Acque,
  Argentario well (Villamontagna/Montevaccino route).
- Torre Vanga exterior and Museo Alpini interior; Torre Verde exterior,
  half-buried door zoom, keyhole views (Jamie sees darkness, Salvanèl
  sees the hidden river); MUSE exterior and atrium with map case.
- Story chain: MUSE visit (moved Adige, no combat), Cycle missing-month
  puzzle rewards which portella (Palazzo Geremia, Via Belenzani),
  mechanical crow steals the sheet, crow downed in Via Belenzani,
  explosion reveals robot, engraved initials prove the conspiracy,
  sheet points to Torre Verde, Salvanèl reads the Torre Vanga passage.
- Station kiosk minigames discovered via crying child in Piazza Duomo:
  Connect Four for MUSE ticket, Buonconsiglio pinball (100 points,
  Cycle bell wins Torre Aquila entry), classic AI, guaranteed win in
  15-20 attempts. Rock-paper-scissors with a child in Piazza Fiera for
  the labyrinth torch: win three times, lose at most three fiorini.
- Fiorini earned by helping citizens (old lady with shopping in Via
  Mazzini near a portella, Brazilian tourist directions), portelle,
  minigames and clues. Fail states on wrong choices, retry from pact
  point.
- Underground mirror labyrinth inspired by Roman Tridentum: 14 rooms,
  intersecting choices, single entrance from Torre Vanga, single exit
  at Adige river level.
- Music themes (Jamie, Alice, Orsola song, Bregostane) and sound
  effects: water, portella, bell, sensor, mirror, crow and explosion,
  combat, bike, bus, car, footsteps, crowd.
- Binary plates and audio stay local for now: connector pushes text
  only.

## Update 2026-12-30

- Piazza Fiera is one empty plate (`piazza-fiera-clean`). The ring of the Disfida (benches, flags, circle, pot on the fire) is a
  separate overlay, `js/ring.js`: it is there only in chapter 1, until Jamie reaches the river. In chapters 2 and 3 there is no
  ring, no pot, no drums and nothing in the way. Its obstacles and the benches that hide people exist only while it is visible.
- The pot is an animated sprite of four frames, the same in the square and in the game of the human chain.
- Test: `node --test tests/ring.test.mjs`.
- Guide: the palace of the Curia, and a close view of the walls with their measures.
- Torre Verde: traffic from five angles, in its lane, stopping at the red light. Bookshop: the bookseller works, the books open.
- Chapter 2: Andrea Borruso crosses the corridor of FBK, a homage (`js/andrea.js`, preview `?scena=andrea`). Once, no choice, nothing is blocked.
- Chapter 2: MAIA has a game of her time, `Bugs` (`js/bugs.js`, preview `?scena=bachi`): silkworms to raise, five cocoons to win, no shooting. IRST is written out in full.
- Chapter 2: the walk from Ponte Alto down to Piazza Dante, on a night map with the monuments of the game (`Hill`, way `dante`). The way is the one drawn by the author on OpenStreetMap: Fersina, San Donà, via Venezia, Port'Aquila.
- Chapter 2: Minos wakes up before the slab opens, and Jamie winds his tail (`js/minos.js`, preview `?scena=minosse`; the walk is `?scena=discesa`).
- Clashes in turns, like SD Snatcher, without weapons (`js/clash.js`; who one meets is in `js/foes.js`): choose a tool (bell, light, water, song) and a part,
  then dodge. They cannot be lost. First one at the gorge: a second, grey Bregostana (`?scena=bregostana`).
- Labyrinth of mirrors below Piazza Dante (`js/labyrinth.js`, `?scena=labirinto`): 14 rooms, a map drawn by a silk thread from Alice's scarf, three reflections,
  and at the end the Minotaur, to be freed from four chains (`?scena=minotauro`). The Bregostana of Piazza Fiera comes to help.
- People in the streets (feedback of a player, 31 December 2026): phrases dealt like cards, remarks on the red dog rare, news of the story, and who is tapped stops and answers. One language for all the saves and links (`sd-tridentum-lang`); the automatic translator of the browser is kept off.
- Stairs are walked (`js/stairs.js`, `?scena=scale`): the party goes down one behind the other into the opening of Piazza Dante, the picture follows them through the earth, and they come out on the stairs of the old river. The same way back up.
- Built (`js/bed.js`; `?scena=canale`, `torre-verde`, `torre-vanga`, `fuochi`, `riva`): the door of the Minotaur opens on a canal that leads to the old bed of the Adige. Torre Verde at its left end (door buried, the Bregostana points to the right), the stone of the pact in the middle, Torre Vanga at the right end: ladder, trapdoor, the room of the tower, the street.
- The night of San Vigilio (`js/fires.js`, `?scena=fuochi`): out of Torre Vanga the view goes up and away to the Doss Trento, people along the Adige, fireworks, a page of the guide. It closes chapter 2, then the three watch from the bank, among the people. The light of the fireworks is limited, so that the screen never flashes.
