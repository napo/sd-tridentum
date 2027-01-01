# SD Tridentum

![Jamie, Alice and the Salvanèl in front of the waterfall of Ponte Alto](docs/assets/social-card.jpg)

A pixel-art adventure set in Trento, Italy, at the end of June 2026, among real places, legends of Trentino and the Feste Vigiliane. A homage to *SD Snatcher* (1990).

**Play it in the browser, free, on a computer or a phone: <https://sdtridentum.it>**

The story is also told in five comics, in Italian, free to read and print: <https://sdtridentum.it/#fumetti> (files in [docs/comics](docs/comics)).

Italian and English. No installation, no account, no cookies, no adverts.

## The story

Jamie Spring Montibeller comes from Nova Trento, Brazil, where people from Trentino emigrated. He wants to give back the good name to an ancestor, Orsola: she listened to the water, and was called a witch. Jamie has no powers: he asks. With him are Alice Thomasi, an environmental engineer who listens to the water with sensors, and the Salvanèl, a sprite in red whom most people take for a small red dog.

Somebody is closing the water, somebody else is selling it before he has it, and the town has forgotten a pact. Breaking a pact hurts, and things improve only when everyone does their part.

**The story can be played to its end**: an opening, four chapters and a last table in Piazza Duomo. See [progress](docs/progress.md) for what is still to do.

## How it plays

- Walk freely through painted places, talk to people, look at things. Nothing can be lost for good, and one can always go back.
- Small games in the middle of the story: carry a bowl without spilling it, catch the drops that play half a song, hold hands in the human chain, find a way through the mirrors.
- Clashes in first person, without weapons: a bell, a light, water and a song.
- A notebook with clues, stories and a guide to Trento. Every part of every note says if it is a **real fact** (with its source), a **legend of Trentino** or **fiction for the game**.

## Places

Railway station, Piazza Dante, Via Belenzani and the Eagle Fountain, Piazza Duomo, Via Mazzini, Piazza Fiera, the Fersina, Mesiano, Povo, the gorge of Ponte Alto, Ponte Cornicchio, Torre Vanga, Torre Verde, the bookshop in San Martino, Palazzo Fugger Galasso, the Castello del Buonconsiglio with Torre Aquila, the cable car and the terrace of Sardagna. The list, with what is real and what is not, is in [zones](docs/zones.md).

## Run it on your computer

There is nothing to build: plain JavaScript on a canvas, no libraries.

```sh
git clone https://github.com/napo/sd-tridentum.git
cd sd-tridentum
python3 -m http.server 8000 -d docs    # then open http://localhost:8000
node --test tests/*.mjs                # the quick tests
python3 tests/play-through.py d        # plays the whole story by itself (needs Playwright, see the file)
```

To open one scene, add `?scena=` to the address, for example `?scena=ponte-alto` or `?scena=tavola`. The saved game is not touched. The names are in the first line of [`docs/js/visit.js`](docs/js/visit.js).

## Documents

| Document | What it says |
|---|---|
| [architecture](docs/architecture.md) | How the code works, and how to add a place, a note or a picture |
| [game design](docs/game-design.md) | Pillars, rules, characters, structure |
| [progress](docs/progress.md) | What is playable, what is to do |
| [coherence](docs/coherence.md) | The clock of the story and the threads that come back |
| [zones](docs/zones.md) | The places |
| [legends](docs/legends.md) | The legends, with their sources |
| [facts to check](docs/facts-to-check.md) | What was verified, and how |
| [image sources](docs/image-sources.md) | Where every picture comes from |
| Story (spoilers) | [chapter 1](docs/chapter-1-script.md), [2](docs/chapter-2-script.md), [3](docs/chapter-3-outline.md), [4](docs/chapter-4-outline.md), [the ending](docs/chapter-5-outline.md) |

## Who made it

Story, places and choices by Maurizio Napolitano (Napo). Many drawings were generated with Muse AI, then cut and corrected. The program and the music were written by Claude AI, which also helped with texts and research. Thanks and credits are in the game, in the menu: *The project*, then *Credits*.

Found a mistake, in the game or about Trento? [Open an issue](https://github.com/napo/sd-tridentum/issues).

## Licences

- Code: `AGPL-3.0-or-later`, see [LICENSE](LICENSE).
- Texts and pictures: `CC-BY-4.0`, **with exceptions** (the Castle, the cable car, the 1966 photograph, provisional backgrounds and others), see [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
