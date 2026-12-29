# Game design

## Pillars

1. **A real city, drawn from reality.** Trento places are drawn from
   reference photographs, never invented. Piazza Dante, Piazza Duomo and
   Piazza Fiera must be recognisable to the people who live there.
2. **The pact.** Breaking a pact hurts. Things improve only when everyone
   does their part, including the protagonist, who has no powers and must
   ask for help.
3. **SD Snatcher in a modern key.** SD exploration, moving and interactable
   characters, investigation, first-person grid-aiming encounters, credits
   and minigames, with 2.5D depth, parallax, dynamic light and reflections.
4. **Water remembers.** The old course of the Adige, covered rogge, the
   Fersina sensors and the Vivane portelle form one system: the water
   Trento overlay.

## Languages

Repository and code are in English. The game is bilingual: the player
chooses Italian or English for interface and dialogues. All player-facing
strings live in `src/i18n/it.json` and `src/i18n/en.json`; no hard-coded
dialogue in code.

## Main characters

- **Jamie Spring Montibeller** — Brazilian from Nova Trento, descendant of
  Trentino emigrants, nerdy, round glasses, no powers. He returns to Trento
  to restore justice to an ancestor branded a witch.
- **Alice Thomasi** — same age as Jamie, environmental engineering graduate
  (UNITN, Mesiano), water-data technician, descendant of the apprentice
  taught to listen to the waters. Not a relative of Jamie: their families
  are linked by the pact, not by blood.
- **The Salvanèl** — red woodland sprite. Those who honour the pact see him
  as he is; everyone else sees a little red dog. In travel scenes he rides
  in the handlebar basket and can switch between dog and sprite form.
- **The Anguane / Vivane** — ambivalent water beings. They help those who
  respect the pact and punish those who break it.
- **The Bregostane** — infiltrators who disguise themselves as Anguane so
  that humans and Anguane fight each other.
- **The Magnate** — invented, elegant and friendly. He comes from
  elsewhere, and nobody says from where. He owns a hundred companies, one
  inside the other, and pays every promise with a new one. With him works
  the manager of the bottling plant, who believes in the project until she
  finds out that she is not paid either.
- **No politicians.** Nobody in Trento is corrupt: many saw something and
  thought that somebody else would check. The Magnate must not resemble a
  real person, nor hint at any court case.

Only Jamie has a fully English name. Other characters have Italian first
names that also sound English and slightly English-mangled Trentino
surnames.

## Story structure

Prologue in Nova Trento, then nine chapters: wet footprints, Alice
Thomasi, Piazza Dante and the lake, the mirror labyrinth, the lost March
of Torre Aquila, the ghost river, the silver of Monte Calisio, Ciusi e
Gobj in Piazza Fiera, and the final Ganzega where the pact is renewed.

## Gameplay systems

- Exploration with keyboard (MSX flavour) and mouse/touch
- Global Trento map and local place map
- Collisions with depth ordering: characters pass behind fountains and
  trees, partially hidden, never over them
- Dialogue boxes that close on tap, on movement, or after a timeout
- Grid-aiming encounters: unmask and disable, do not kill
- Puzzles, minigames and fiorini delle Vigiliane earned by helping citizens
- Travel scenes with no backgrounds, only motion: electric bike with
  animated pedalling, hair and face; bus line 5 with passengers at the
  windows; electric car with Jamie or Alice driving, closed door and
  half-bust occupants in the cabin

## Licences

Code `AGPL-3.0-or-later`; content such as images and texts `CC-BY-4.0`.
