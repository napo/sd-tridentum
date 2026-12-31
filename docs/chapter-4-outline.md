# Chapter 4 - outline (proposal, to be approved)

Working title: IT *Il mese che manca* / EN *The missing month*.

Sunday 28 June 2026, the morning after chapter 3. Marks: [L] legend or tradition, [H] history or fact, [INV]
invented. Sources at the end. Built so far: scene 0 (`js/castle.js`, preview at `?scena=castello`).

**In one line.** Nobody stole March: people stopped calling her. What is forgotten comes back only if somebody
calls it aloud, and keeps the promise made while calling.

## The idea

- March was painted on wood, near the spiral stair, and burned [H]. In the game he is also **somebody** [INV]: a girl
  with wet shoes and untidy hair, who changes mood every ten seconds. When the stair burned she ran away. Everybody looks for a boy. Her first line, by the
  author: IT *Sì, sì... lo so. Marzo sembra un nome da maschio. Ma anche Andrea, no?* EN *Yes, yes... I know. March sounds like a boy's name.
  But so does Charlie, right?* (in English Andrea is a woman's name, so the joke needs another one)
- In Trentino, between February and March, young men climbed a hill, lit a fire and shouted to the village: it is the
  *Tratomarzo* [L]. From the 1500s the synods and the prince-bishop forbade it many times [H]. So nobody called her any more.
- March has a debt: in the tale of the "lent days" she borrowed three days from April to take her revenge on an old
  woman [L, Northern Italy, no Trentino version found]. She never gave them back [INV]. That is why she hides.
- There is no villain. After the Magnate, who promised too much, here is somebody who is ashamed of one promise.

## Rules

- **The fresco is not healed.** The corner stays empty, as it is in reality. March comes back to the town, not to the wall.
- The frescoes are shown only inside Torre Aquila, as they are, never "completed", and Jamie does not walk inside them. In the box of chapter 3 stay our eleven little pictures.
- Always June: March brings wind, sun and quick rain, never snow or bare trees.
- The rooms above and below the Months are closed to the public [H]: Jamie enters only with the attendant, and the notebook says so.
- The attendant is invented, resembles no real person, and does her job well.
- No fire on the hill: it is June and it is dry. Lanterns instead.
- No couples shouted by others: the Salvanel tries with Jamie and Alice, and both answer "No!" together. They shout promises.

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
1. **Twenty-one** - The Castle, the walkway on the walls that leads to the tower [H]. Visits are at fixed times, with the
   staff, about twenty people at a time [H]. The attendant counts: twenty-one. Again: twenty-one. *Mini-game: the group moves,
   find who has no ticket: only one leaves wet footprints.* She runs into the tower.
2. **Eleven months** - The room. The guide: around 1400, prince-bishop George of Liechtenstein, probably Master Wenceslas [H].
   The little pictures of the box start to tremble: in each there is one thing out of place. *Mini-game: find in each
   picture what belongs to March* (a kite in August, a violet in December, an umbrella in July). Each month has kept a piece of her: nobody took the whole.
3. **The burned corner** - The south-east corner, where March was [H]. The Salvanel smells the soot and goes quiet: he remembers her.
   The wet footprints go down the spiral stair.
   **Seen in the author's pictures:** the trapdoor is really there, a small dark square in the vault of Porta Aquila, and can be seen by anyone who walks under it. Above the arch there is a painted shield with a black eagle,
   so the Salvanel can answer Alice: IT *E quella lì, allora?* EN *And what is that, then?* From below, two eyes look out of the hole: it is March.
4. **The trapdoor** - With the attendant, in the old guard room. In the floor there is a trapdoor over the gate below, from which the
   guards watched who came and went [H]. *Mini-game: seen from above, everybody is a hat: recognise March among the people who go through Porta Aquila.*
5. **Mad March** - Via San Marco and the walls. She runs, and the weather runs with her. *Mini-game: cross the street with the umbrella: open for
   the rain, closed for the wind, hat for the sun.* It cannot be lost: one only gets wet.
6. **The half-buried door** - At Torre Verde, on the side where the Adige used to run [H]. The door [INV] is stuck. **Here the choice of chapter 1 comes back:**
   - `G.choice === "bread"`: the false Anguana is there and holds the door. IT: *Prima si lascia, poi si chiede. Tu hai lasciato.*
     EN: *First you leave, then you ask. You left.*
   - `G.choice === "run"`: nobody comes. Jamie does it alone, with a longer game. The game does not comment.
   A save without the choice counts as "run".
7. **March's room** - Behind the door [INV]: umbrellas, hats, kites, single gloves, all that the wind has taken from the town. She tells of the hill, the
   shouting, the ban. IT: *Prima mi chiamavano. Poi l'hanno vietato. Poi se ne sono dimenticati.* EN: *They used to call me. Then it was forbidden. Then they
   forgot.* And the debt: three days. "I cannot come back without them."
8. **Three days** - Who has a day to give? Not money: time. *Three people give a day for the water, and each asks for something small:* clean a
   bowl at a fountain, check a sensor, put the lost umbrellas back in the hands of their owners. The manager of the bottling plant gives the first one.
9. **The cable car and the call** - The author's idea: they go up to Sardagna with the cable car, open since 4 August 1925 [H]. Four minutes in the cabin over the Adige: Trento
   gets smaller and Jamie recognises from above every place of the game. From the terrace "Busa degli Orsi" (real bears lived there [H]) the whole town can be seen.
   Evening, lanterns, pans and cowbells. *Mini-game of rhythm: shout, wait for the echo, make noise.*
   Each shouts a promise; for each one a window lights up in Trento. The last is Jamie's. Then a silence. Then wind.
   **The joke is real:** on very windy days the cable car does not run and a bus takes its place [H]. March has come, so they go home by bus. IT: *Ha sentito.* EN: *She heard.*
10. **Towards chapter 5** - March gives April her three days: it rains, one real June rain. She passes Torre Verde, laughing, and where she has walked water comes out between the
    stones: the Adige, that has not run there since the 1800s [H]. In the tower the attendant counts the visitors: twenty. She looks at the empty corner, and leaves the
    window open.

## To decide

1. Decided by the author on 30 December 2026: March is a girl, and she is seen.
2. The hill: Sardagna with the cable car, idea of the author (31 December 2026), to be confirmed.
3. The title.
4. Length: ten scenes, six games. If it is too long, scene 5 and scene 8 can become one.

## What we have, what is needed

- Ready: Torre Verde, the eleven pictures, the manager, the false Anguana, the hermit, the seller, music and rain sounds.
- Pictures to make: the Castle as a whole, Torre Aquila from the street, the entrance; the walkway on the walls; the room of the Months (architecture only, our own pictures on the walls, one corner empty); the spiral stair and guard room;
  Porta Aquila from the street and from above; the half-buried door and March's room; the cable car (lower station, cabin from inside with Trento below, terrace of Sardagna in the evening).
- Characters: March (walk in 4 directions, 8 faces: sun, rain, wind, sulk, laugh, fear, shame, surprise), the attendant (same), twenty visitors from the crowd we already have.
- Photographs by the author, on the spot: walkway, Porta Aquila, tower from Via San Marco, lower station, inside of the cabin, view from the cabin and from the terrace "Busa degli Orsi".
- To ask the Castle: whether they agree with a drawn version of the rooms, what may be published under an open licence, and whether somebody there would read the script.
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
- Tratomarzo and its bans: [Museo degli usi e costumi della gente trentina, on Vivoscuola](https://www.vivoscuola.it/content/view/pdf/112913) (Read).
- The lent days: [Quotidiano.net](https://www.quotidiano.net/magazine/giorni-vecchia-cosa-sono-quando-rk54wuc8) (Excerpt).
- The cable car: [Provincia, the hundred years](https://www.ufficiostampa.provincia.tn.it/content/view/pdf/281217) (Excerpt), time and wind: [Trentino per tutti](https://www.trentinopertutti.com/funivia-trento-sardagna/) (Excerpt),
  running in the summer of 2026: [Comune di Trento](https://www.comune.trento.it/Novita/Comunicati/La-Funivia-di-Sardagna-sara-chiusa-per-manutenzione-giovedi-15-e-venerdi-16-ottobre) names only two days of works in October (Excerpt).
  The terrace and the bears: [Visit Trentino](https://www.visittrentino.info/en/guide/sardagna-s-panoramic-terrace-busa-degli-orsi_md_84750484) (Excerpt); other pages give another date for the bears, to be checked.
- The walls, Torre Verde and the old Adige: [legends.md](legends.md), 7, 9 and 10.
