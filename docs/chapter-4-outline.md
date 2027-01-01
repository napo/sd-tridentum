# Chapter 4 - outline

Built: the whole chapter is playable since 1 January 2027, and the ending follows it ([chapter-5-outline.md](chapter-5-outline.md)). The Castle gave the author permission and prefers to see it published. The lists "To decide" and "What is needed" below are the history of the work.
**The room of the Months**: the frescoes are never redrawn. The plate leaves three empty panels, and a script puts there the reproductions of April, May and June (public domain). The corner of March stays bare plaster.

Working title: IT *Il mese che manca* / EN *The missing month*.

Sunday 28 June 2026, the morning after chapter 3. Marks: [L] legend or tradition, [H] history or fact, [INV]
invented. Sources at the end. Built so far: scene 0 (`js/castle.js`, `?scena=castello`) scenes 1 to 4 (`js/march.js`, `?scena=torre-aquila`, `marzo`, `stanza-marzo`) and scene 5 (`js/sardagna.js`, `?scena=funivia`, `chiamata`).

**In one line.** A painting can be lost for ever; a custom comes back if somebody does it again. For three chapters the water called and somebody answered: now it is our turn to call.

## The idea

- March is a girl with wet shoes and untidy hair [INV]. She is the month, not the painting. Everybody looks for a boy. Her first line, by the author: IT *Sì, sì... lo so. Marzo sembra un nome da maschio. Ma anche Andrea, no?* EN *Yes, yes... I know. March sounds like a boy's name.
  But so does Charlie, right?* (in English Andrea is a woman's name, so the joke needs another one)
- Jamie understands her: his people left Trento in 1875 and were forgotten here, but in Nova Trento they kept the dialect and the stories.

## Rules

- **Nothing false about a real thing** (rule of the author, 31 December 2026). History and legends are told as the sources tell them. What is invented concerns only our characters, and is declared: somebody says it in the scene, and the notebook says it on the page.
  Nobody may leave the game thinking that March is hidden in Torre Aquila.
- **The fresco is not healed.** The corner stays empty, as it is in reality. March comes back to the town, not to the wall.
- The frescoes are shown only inside Torre Aquila, as they are, never "completed", and Jamie does not walk inside them. In the box of chapter 3 stay our eleven little pictures.
- Always June: March brings wind, sun and quick rain, never snow or bare trees.
- The rooms above and below the Months are closed to the public [H]: Jamie enters only with the attendant, and the notebook says so.
- The attendant is invented, resembles no real person, and does her job well.
- No fire on the hill: it is June and it is dry. Lanterns instead.
- No couples shouted by others: the Salvanel tries with Jamie and Alice, and both answer "No!" together. They shout promises.

## Pace

The first draft had ten scenes and six games: too slow. Now there are **five scenes, two games** (the months in scene 2, the call in scene 5) and a run (scene 3). The leaflet of scene 0 can be skipped. Target: 25 minutes.
Every scene must change something: one goes in, one loses her, one finds her, she speaks, the town calls. A scene that only explains goes into the notebook.
Who painted the eleven little pictures of chapter 3: March did [INV]. IT *Li ho fatti io, i miei undici compagni. Io non sto mai ferma: non mi sono riuscita.* EN *I made them, my eleven friends. I never sit still: I could not do me.*

## Scenes

   The end of chapter 3 already points here: Alice shows the map of the whole Castle and Torre Aquila lights up (`c10.where` in `js/finale.js`).
   **The music** (`castle` in `js/music.js`): an old dance for lute and recorder, twelve bars, one for each month. In the third bar there is only a drum: March is missing there too. It grows by one instrument for every part of the Castle
   that takes its colours, and it already arrives at the end of chapter 3, from far away, when Jamie opens the box of the months. When March comes back, at the end of the chapter, the third bar will have its notes.
0. **The Castle takes its colours** (idea of the author, 31 December 2026) - Sunday morning, the entrance in Via Bernardo Clesio. One can walk. IT goal: *Entra nel Castello*. EN: *Go into the Castle*.
   At the ticket desk, the attendant. Torre Aquila has its own ticket, on top of the one for the Castle; one goes in every 45 minutes, with the staff [H]. While they wait she gives them an old folded leaflet [INV].
   It is the illustrated visitor map of the Castle (used with permission), faint like an old print: each part takes its colours, in the order in which it was built, and at the end the hand of the attendant points at Torre Aquila. The player opens each fold with a tap; it can be skipped; every fold becomes a page of the guide.
   **Who tells it: the attendant.** Short sentences, what she has said a thousand times. Jamie asks. Alice only where it is her field (the road to Aquileia). The Salvanel was there, and has his own version.
   **No spoilers:** the frescoes are not shown here, and the pictures in the box of chapter 3 stay the ones we made. The player sees the real Months for the first time inside the tower, in scene 2.
   Between 1400 and 1528 there is one more fold: 1475, the loggia of bishop Hinderbach ([Università di Verona](https://www.dcuci.univr.it/documenti/OccorrenzaIns/matdid/matdid299079.pdf): 1472-1475) [H].
   - *At the desk.* IT Attendant: Torre Aquila? Un biglietto in più. Si entra ogni quarantacinque minuti, e si entra con me. - Jamie: E intanto? - Attendant: Intanto c'è questo. Si apre piano: è vecchio.
     EN: Torre Aquila? One more ticket. You go in every forty-five minutes, and you go in with me. - And meanwhile? - Meanwhile there is this. Open it slowly: it is old.
   1. *Castelvecchio, 1200s* [H]. IT Attendant: Il pezzo più vecchio. Milleduecento: una fortezza, vicino alle mura. EN: The oldest piece. The 1200s: a fortress, by the town walls.
   2. *Torre Aquila, around 1400* [H]. IT Jamie: E quella, tutta sola in fondo? - Attendant: Torre Aquila. Quella dopo, con me. - Jamie: Si chiama così perché c'era un'aquila! - Alice: No. Perché da lì, probabilmente, partiva la strada per Aquileia.
      - Salvanèl: Io ve l'avevo detto: porta il nome dell'aquila. Quasi.
      EN: And that one, all alone at the end? - Torre Aquila. That one later, with me. - It is called that because there was an eagle! - No. Because the road to Aquileia probably started there. - I told you: it is named after the eagle. Almost.
   3. *Magno Palazzo, 1528-1536* [H]. IT Attendant: Il vescovo Bernardo Cles voleva un palazzo. L'ha avuto in otto anni. - Salvanèl: Il Diavolo l'altro l'ha fatto in una notte.
      EN: Bishop Bernardo Cles wanted a palace. He got it in eight years. - The Devil built the other one in one night.
   4. *Giunta Albertiana, 1686* [H]. IT Attendant: E questo unisce i due. Una cucitura. - Jamie: Tre palazzi che fanno finta di essere uno.
      EN: And this one joins the two. A seam. - Three palaces pretending to be one.
   The outer wall with the bastions belongs to the works of Bernardo Cles [H].
   The lines about the year painted around 1400, bishop George and 1407 move to scene 2. A bell rings: it is time to go in.
1. **Twenty-one** - The Castle, the walkway on the walls that leads to the tower [H]. About twenty people at a time, with the staff [H]. The attendant counts twenty-one:
   there is a girl with untidy hair who leaves wet footprints [INV].
2. **The room of the Months: only what is true** - Eleven months painted around 1400 [H]. March is lost: many say in a fire, and there is no certain answer [H, asked to the Castle]. The attendant says it plainly: nothing is hidden, nobody has found it, that corner is empty.
   *Game: match each month with what is really painted there.* The girl looks at the empty corner and runs away.
3. **Mad March** - They follow her through the town: sun, wind, rain [INV; "mad March" is a saying].
4. **The door of Torre Verde** - The one seen from below in chapter 2 [INV]. The Bregostana helps (`G.choice`). Behind it, umbrellas, hats, kites. The girl speaks. IT: *Io non sono nel muro. Quello era un dipinto. Io sono il mese.* EN: *I am not in the wall. That was a painting. I am the month.*
   She tells of *Ciamar Marzo*, or *Trato Marzo* [H]: young people on a hill, a fire, shouts and noise at the end of February; the bans from the 1500s on; in some valleys they still do it.
5. **The call** - By cable car to Sardagna. This time it is the town that calls [INV: it is June, and nothing says that it was done at Sardagna]. In the real custom they shouted engagements, true or invented; here they shout promises. Wind, a June rain, home by bus.
   In the tower the attendant counts twenty. The corner stays empty.

**Dropped:** pieces of March hidden in the other eleven months (it would make people believe something false about a real work of art); the second trapdoor; the three days owed to April; the days collected in town; March as the reason why there is less water.

## To decide

1. Decided by the author on 30 December 2026: March is a girl, and she is seen.
2. The hill: Sardagna with the cable car, idea of the author (31 December 2026), to be confirmed.
3. The title.
4. The five scenes above: proposal of 31 December 2026, to be approved.

## What we have, what is needed

- Ready: Torre Verde, the eleven pictures, the manager, the false Anguana, the hermit, the seller, music and rain sounds.
- Pictures to make: the Castle as a whole, Torre Aquila from the street, the entrance; the walkway on the walls; the room of the Months (architecture only, our own pictures on the walls, one corner empty); the spiral stair and guard room;
  Porta Aquila from the street and from above; the half-buried door and March's room; the cable car (lower station, cabin from inside with Trento below, terrace of Sardagna in the evening).
- Characters: March (walk in 4 directions, 8 faces: sun, rain, wind, sulk, laugh, fear, shame, surprise), the attendant (same), twenty visitors from the crowd we already have.
- Photographs by the author, on the spot: walkway, Porta Aquila, tower from Via San Marco, lower station, inside of the cabin, view from the cabin and from the terrace "Busa degli Orsi".
- The Castle: permission received (31 December 2026). Credit to be shown: "Credits: Museo Castello del Buonconsiglio". Still to know: the licence of the drawn rooms.
- To check with somebody who knows: Tratomarzo (Museo degli usi e costumi della gente trentina, San Michele), and whether a Trentino version of the lent days exists.

## Sources

Read = page read; Excerpt = only the text shown by the search.

- The parts of the Castle: [Castello del Buonconsiglio](https://www.buonconsiglio.it/en/castello-del-buonconsiglio/) (Excerpt: 1686, 1528), [Comune di Trento](https://old.comune.trento.it/Aree-tematiche/Cultura-e-turismo/Visitare/Musei/Schloss-Buonconsiglio/(language)/eng-GB) (Excerpt: 1528-1536),
  [Ministero della Cultura](https://cultura.gov.it/luogo/castello-del-buonconsiglio) (Excerpt). One page of the Touring Club says 1668 for the Giunta: the date of the museum is used.
- The name of Torre Aquila: [Trentino Cultura](https://www.cultura.trentino.it/Luoghi/Tutti-i-luoghi-della-cultura/Palazzi-storici/Torre-Aquila) (Excerpt: "probably", the road to Aquileia); same in [Castelli del Trentino](http://www.castellideltrentino.it/Siti/Torre-dell-Aquila) (Excerpt).
- The outer wall, 1500s, and the plan of 1837 to pull down Castelvecchio, refused by the town council: [Provincia, 2015](https://www.ufficiostampa.provincia.tn.it/Comunicati/LA-CINTA-MURARIA-DEL-BUONCONSIGLIO-TORNERA-A-SPLENDERE) (Excerpt).
- Separate ticket for the tower, visits every 45 minutes: [Castello del Buonconsiglio](https://www.buonconsiglio.it/en/castello-del-buonconsiglio/plan-your-visit-to-buonconsiglio-castle/); with the staff, at fixed times: [dolomiti.it](https://www.dolomiti.it/it/castelli-e-fortezze/castello-del-buonconsiglio) (Excerpts).
- March, on wood, lost in a fire: [Catalogo generale dei beni culturali](https://catalogo.cultura.gov.it/approfondimento/il-ciclo-mesi-torre-aquila-trento/l-alternarsi-mesi-e-stagioni) (Excerpt).
  The south-east corner and the stair: [Progetto Storia dell'Arte](https://www.progettostoriadellarte.it/2020/09/05/torre-aquila-e-il-ciclo-dei-mesi/) (Excerpt). Other pages say "probably": the notebook must say so too.
- What each month shows, and George of Liechtenstein in 1407: [Finestre sull'Arte](https://www.finestresullarte.info/es/obras-y-artistas/el-ciclo-de-los-meses-de-torre-aquila-en-el-castillo-del-buonconsiglio-una-obra-maestra-del-gotico-internacional-en-trento) (Read).
- Guard room, trapdoor, closed rooms: [Archeologia voci dal passato](https://archeologiavocidalpassato.com/tag/torre-aquila-castello-del-buonconsiglio/) (Read),
  [Ministero della Cultura](https://cultura.gov.it/evento/i-segreti-del-castello-del-buonconsiglio-e-le-sue-collezioni-sui-social) (Excerpt).
- Visits with the staff, about twenty people: [Castello del Buonconsiglio](https://www.buonconsiglio.it/en/castello-del-buonconsiglio/plan-your-visit-to-buonconsiglio-castle/) (Excerpt). Open on Sundays: [Trento.info](https://www.trento.info/dettaglio-attrazione/-/c/n/torre-aquila--castello-del-buonconsiglio_8caa7013-79f3-51e1-ba45-79ac399c8ae5) (Excerpt).
- "Calling March", *Ciamar Marzo*, *Trato Marzo*, still done: [Visit Trentino](https://www.visittrentino.info/en/guide/what-to-do/events/trato-marzo_e_107934307) (Excerpt).
- March lost in a fire: [Musei online](https://www.museionline.info/trentino-alto-adige-musei-monumenti/castello-del-buonconsiglio) (Excerpt); "at an unspecified time": [Arte.it](https://www.arte.it/calendario-arte/trento/mostra-camera-picta-77757) (Excerpt).
- Tratomarzo and its bans: [Museo degli usi e costumi della gente trentina, on Vivoscuola](https://www.vivoscuola.it/content/view/pdf/112913) (Read).
- The lent days: [Quotidiano.net](https://www.quotidiano.net/magazine/giorni-vecchia-cosa-sono-quando-rk54wuc8) (Excerpt).
- The cable car: [Provincia, the hundred years](https://www.ufficiostampa.provincia.tn.it/content/view/pdf/281217) (Excerpt), time and wind: [Trentino per tutti](https://www.trentinopertutti.com/funivia-trento-sardagna/) (Excerpt),
  running in the summer of 2026: [Comune di Trento](https://www.comune.trento.it/Novita/Comunicati/La-Funivia-di-Sardagna-sara-chiusa-per-manutenzione-giovedi-15-e-venerdi-16-ottobre) names only two days of works in October (Excerpt).
  The terrace and the bears: [Visit Trentino](https://www.visittrentino.info/en/guide/sardagna-s-panoramic-terrace-busa-degli-orsi_md_84750484) (Excerpt); other pages give another date for the bears, to be checked.
- The walls, Torre Verde and the old Adige: [legends.md](legends.md), 7, 9 and 10.
