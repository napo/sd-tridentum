# SD Tridentum
 
An SD Snatcher-like adventure set in present-day Trento, Italy, during the
Feste Vigiliane.

**Play chapter 1 in the browser: <https://napo.github.io/sd-tridentum/>**

Jamie Spring Montibeller, a Brazilian descendant of Trentino emigrants from
Nova Trento, returns to Trento to restore justice to an ancestor who was
branded a witch because nobody believed her warnings. Jamie has no powers:
he must find Alice Thomasi, an environmental engineering graduate who works
with water data and sensors, and who inherited the gift of listening to the
waters. With them travels the Salvanèl, a red woodland sprite whom only
those who honour the old pact can see as he is; everyone else sees a little
red dog.

Wet footprints on dry porphyry, false Anguane, hidden Bregostane, a corrupt
politician and a ruthless entrepreneur using each other, and a city that
still remembers the river it was separated from. The message of the game is
simple: breaking a pact hurts, and things only improve when everyone does
their part.

## Gameplay

- Top-down SD exploration of real Trento places, drawn from reference photos
- Moving, interactable characters, keyboard and mouse controls
- Investigation notebook, puzzles and minigames
- First-person grid-aiming encounters in the SD Snatcher tradition:
  unmask and disable, do not kill
- In-game currency: fiorini delle Vigiliane, earned by helping citizens
- Travel scenes with no backgrounds, only motion: electric bike, bus line 5
  and electric car
- 2.5D presentation: parallax, dynamic light, reflections and a
  "water Trento" overlay showing the old course of the Adige

## Places

Trento station, Piazza Dante and its monuments and lake, the mirror
labyrinth beneath the gardens, Piazza Duomo and the petrified eagle at the
start of Via Belenzani, the Vivane portelle, the Fersina sensors, Torre
Vanga, Castello del Buonconsiglio and Torre Aquila with its lost March,
the ghost river and Torre Verde, Monte Calisio and its silver mines,
Piazza Fiera for the Disfida dei Ciusi e Gobj, and the UNITN environmental
engineering campus in Mesiano.

## Technology

Rust core with a React interface, playable on the web and as a desktop
application. The repository and the code are written in English.

## Languages

The game itself is bilingual: the player chooses **Italian** or **English**
for the interface and the dialogues.

## Status

Concept and prototyping phase: storyboard, comic booklet, character and
vehicle sprites, a playable Piazza Duomo vertical slice, 2.5D scene tests
animated travel scenes and the two on-foot routes between Piazza Duomo
and Piazza Fiera, drawn stage by stage from real photos, exist as
prototypes: see `prototypes/walk-routes-demo.html`. Also prototyped from
real photos: the Vivane portelle that open on click
(`prototypes/vivane-portelle.html`), the bicycle arrival at the Fersina
following a hand-drawn route (`prototypes/fersina-bike-arrival.html`),
Alice placing her water sensor (`prototypes/fersina-sensor.html`), the
Trentino bus route up to the Mesiano university gate, where Alice gets
off and walks in (`prototypes/mesiano-bus-route.html`), and the Mesiano
classroom with the water-probe diagram on screen and a professor and
students to talk to (`prototypes/mesiano-classroom.html`). The full game
build has not started yet.

## Licences

- Code: GNU Affero General Public License v3 or later
  (`AGPL-3.0-or-later`), see [LICENSE](LICENSE).
- Content, including images, sprites, texts and the comic booklet:
  Creative Commons Attribution 4.0 International (`CC-BY-4.0`),
  see [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
