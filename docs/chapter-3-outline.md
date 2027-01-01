# Chapter 3 - outline

Built: the whole chapter is playable. What changed from this outline is written under "What we already have".

Working title: IT *Il chicco che manca* / EN *The missing grain*.

Saturday 27 June 2026, the morning after the Feste Vigiliane. Marks: [L] legend, [H] history or
fact, [INV] invented. Sources at the end.

**In one line.** The town broke a promise because it was not paying attention; the Magnate breaks
promises for a living. He is beaten by somebody who, for once, reads to the end.

## Rules

- No politician, no party, no public officer who does wrong. The real mayor of chapter 1 is not in
  this chapter.
- The Magnate resembles no real person: no country, no trade in buildings or department stores, no
  accountant, no trial. In the game he is only "the Magnate"; he signs "E.C.".
- Nobody defeats him by force. He falls when the promises are read aloud, one after the other.

## Scenes

1. **Free water** - Piazza Fiera, in order again: the ring of benches and the fire were there only for the
   Disfida of Ciusi and Gobj, and in this chapter they are gone. A white stand [INV] gives away elegant bottles of "Pact Water", right
   next to the Casa dell'acqua, the free water dispenser of the town, open since 24 April 2026 [H].
   A long queue on one side; on the other a little girl fills her own bottle. "But this one has a
   label." On the label there is the hand and the wave of the stone in chapter 2: he has stolen the
   sign. To have a bottle you sign a sheet. Everybody signs, nobody reads. **Jamie signs too.**
2. **The same water** - Alice tests the bottle and the Casa dell'acqua with her probe. *Mini-game: match
   the two curves.* They are identical. In the evening the manager fills the bottles, alone, at the
   dispenser: that is the "secret spring" [INV]. "It is only for this week. He promised me." He does not sell water: he sells the idea that
   everybody's water is worth less. Note: the dispenser is linked to the town's network, and most of the
   water of Trento is pumped from the ground water by 15 wells [H]. No shopkeeper speaks against the
   dispenser.
3. **The notice** - To bottle mineral water one needs a concession; the request is published and
   anybody can send remarks [H]. The notice of the Magnate [INV] has been there for weeks, the time
   runs out at midnight, and there is not one remark. "I thought somebody else would read it", say
   three people we already know. *Mini-game: go round the town and collect remarks, one for each
   person helped in chapters 1 and 2.*
   **The bookseller** [INV]: a small bookshop in Via San Martino, behind Torre Verde and near the Castle. He reads everything to the end, even the
   label of the fire extinguisher. He is the only one who has read the notice and told nobody: "Nobody
   asked me." *Mini-game: find the right book with three clues* (`js/shelf.js`, it cannot be lost); six real books from
   [legends.md](legends.md), title, author and year only, no covers. The right one is the guide by Ambrosi, 1881, which tells the legend [L].
   Behind it, where nobody looks: his copy of the notice. Page eleven, in small print: "The contracts will be signed tonight, at
   Palazzo Galasso" [INV]. This leads to scene 4. He tells the legend of the
   palace, and the trick: "The important thing is always written where nobody looks." Nine more real books can be taken in hand in the two rooms (`js/books.js`): only Jamie and the Salvanel comment. The shop has two doors, and
   Jamie comes in by the one where the Adige used to run [H, to confirm with him]. We already met him
   in chapter 1, out for a walk in the last stretch of Via Belenzani. He is a
   real person: he gave his consent to the author on 30 December 2026, and so did the co-owner of the shop. He confirmed his lines on the same day.
4. **The Devil's Palace** - Palazzo Fugger Galasso, lent for the evening [INV]. The legend of the banker, the palace built in
   one night and the hidden clause [L]. The gate, the entrance hall and the chapel are real [H]; the palace is private, only
   the courtyard can be visited, and the notebook says so. The reception is in the entrance hall, with the wall of
   handshakes: "We are all friends here." No party in the chapel.
5. **The hundred boxes** - *Mini-game (`Nest`): of three boxes only one has the real signature "E.C."; inside there is the next
   company, which "pays for everything".* The fifth is empty.
6. **The missing grain** - In the chapel the important thing is high up, where nobody looks; in a contract it is at the bottom,
   in small print. *Mini-game (`Lens`): under the lens the contract says "blah blah", but for one line: without the bottler's
   signature it is worth nothing.* Jamie shows the empty box to the manager. She has not been paid for four months. She keeps
   the pen. The Magnate: "The water is mine! I swear it!" The Salvanel: "Then let us go and see the eagle."
7. **The eagle** - Piazza Duomo, the fountain that knows who swears falsely [L]. All ask the Magnate for
   one thing: to swear that the water is his. He begins three times. Then all his phones ring together.
   He is not arrested: he leaves, with a very small suitcase.
8. **Everybody signs** - The remarks are sent a minute before midnight; the first one is the
   bookseller's, eleven pages long. Jamie crosses out his name from
   the sheet of the morning, and this time he reads what he signs. At the Casa dell'acqua
   everybody fills a bottle of their own.
9. **Towards chapter 4** - The last box was not quite empty: at the bottom, eleven little pictures, one
   for each month. March is missing [H: Torre Aquila].

## What we already have

Piazza Dante, Piazza Duomo, the Eagle Fountain, Palazzo Fugger Galasso from outside and its entrance
hall; `magnate-sprites.webp` (silver hair, dark suit, "E.C." on the jacket) for the Magnate.

Previews, outside the story and not final: `?scena=fiera` (scenes 1 and 2: the stand, the signature, the two waters, the evening; in `js/water.js`),
`?scena=libreria` (Torre Verde, the door on Via Manzoni, the bookshop)
and `?scena=palazzo` (scenes 4 to 6), in `js/chapter-3.js` and `js/boxes.js`. The three are linked: from Piazza Fiera one can play as far as the palace.

**The finale is in the game** (scenes 3 and 7 to 9, `js/finale.js`, preview `?scena=finale`), and the panel at the end of chapter 2 opens chapter 3.
Changes from this outline: the remarks are collected at the Eagle Fountain itself, in one place, instead of around the town: six people (Elia, a Strozzera, the child, the
stall keeper, the hermit of Ponte Alto, Napo) plus the bookseller's eleven pages, which others mention; he has no new line. The Magnate answers three questions, and at each
false answer the eagle wakes a little more. No outcome is promised for the remarks: "now somebody has to read them". Suitcase, bottles and letter are
drawn by code; the eleven little pictures are our own and copy nothing from the frescoes.

**On foot** (`js/procession.js`, preview `?scena=corteo`): from the Devil's Palace everybody goes to the Eagle Fountain by the real road of chapter 1 - Corte dei conti, then Via
Belenzani, where the bookseller joins without a word - and after the oath runs to Piazza Fiera by Via Garibaldi, Via San Vigilio and Via Mazzini. The theme `march` starts when the
manager sees the empty box and grows street after street (`Sound.heat`); it stops when the eagle cracks. Then come the phones, and `joy`: grandma's song in a major key.

## What is needed

- Pictures: the bookseller and his shop, the manager (sprite and face), the stand, the bottle with its label, the boxes, the hall of
  the reception, the wall of handshakes (invented faces only).
- To check: the wording of
  the rules on concessions, with somebody who knows them.

## Sources

- The legend: [hiSTORIC Trento](https://www.historictrento.it/storie/rinascimento/palazzo-del-diavolo/),
  [La Voce del Trentino](https://lavocedeltrentino.it/arte-cultura/conoscere-la-citta-il-palazzo-del-diavolo-a-trento/),
  [italia.it](https://www.italia.it/it/trentino/trento/palazzo-fugger-galassio). The eagle: [legends.md](legends.md), 1.
- The water of Trento: [ANSA, 2023](https://www.ansa.it/trentino/notizie/2023/03/13/siccita-novareti-a-trento-situazione-seria-ma-sotto-controllo_e2da353b-4f45-402a-94cd-21745a641c10.html).
- The Casa dell'acqua: [Comune di Trento](https://www.comune.trento.it/Novita/Notizie/In-piazza-Fiera-la-prima-Casa-dell-acqua-liscia-o-gassata-e-gratuita),
  [Radio e TV, the opening](https://www.radioetv.it/2026/04/24/inaugurata-in-piazza-fiera-la-prima-casa-dellacqua-di-trento/).
- Concessions: [Provincia di Trento, the rules](https://www.provincia.tn.it/en/News/Insights/Bottled-mineral-and-thermal-waters) (provincial law 14/2020),
  [TrentoToday, how to send remarks](https://www.trentotoday.it/attualita/peio-concessione-fonte-alpina-come-presentare-le-osservazioni.html) (a real case in Peio, not named in the game).
- Dates of the 2026 festival: [Vita Trentina](https://www.vitatrentina.it/2026/06/04/le-feste-vigliane-2026-il-programma-per-la-43a-edizione/).
