# Chapter 1 - The water is calling / L'acqua chiama

Script for `index.html`, the game. Numbers like [L1] point to the entries in
`legends.md`; [INV] marks what is invented by us.

**In one line:** Jamie follows wet footprints from Piazza Dante to Piazza
Duomo and Piazza Fiera, unmasks a false Anguana, and finds out she was only hungry.

**When:** dusk, during the Feste Vigiliane. Bregostane come out after the
evening Ave Maria [L2].

**What the player learns:** the pact, the double view, how to unmask.

## The three clues

Each clue is found by exploring and explains one move of the final encounter.

| Clue | Found in | Unlocks |
|---|---|---|
| Boot treads in the wet prints | Scene 1 | Photo -> boots |
| She shrinks when the bell rings | Scene 3 | Bell -> veil |
| Somebody empties the portelle | Scene 4 | Polenta -> hand |

The player can reach the encounter with fewer clues: it is harder, never
blocked.

## Fiorini

| Where | Gain | Cost |
|---|---|---|
| Directions to the Brazilian tourist (scene 1) | +2 | |
| Milk for the portella (scene 2) | | -1 |
| Shopping bag of the lady of Via Mazzini (scene 7) | +2 | |
| Hint from the stall keeper (scene 5, optional) | | -1 |
| A portion of polenta (scene 5) | | -1 |

## Opening [Orsola and Jamie are INV]

Ten short pictures, can be skipped. *Brazil, 23 June 2026*: a map of Brazil with Nova
Trento, then grandma and Jamie on the bench.

1. **Why Nova Trento.** Its people came from the Trento area in 1875 and still
   speak the dialect (source: IBGE). They packed little: dialect, polenta, stories.
2. **The stories.** The Vivane, women of water, and the pact: respect for help.
   The Bregostane, hairy and hungry; the door shut at the Ave Maria.
3. **Orsola**, the ancestor in Trento who listened to the water. She said the pact
   was broken; they called her a witch [INV].
4. **Why now.** The fountain by the bench comes and goes, like breath [INV]: the sign
   Orsola spoke of. The 26th is Saint Vigilius, the whole city will be there. Jamie
   leaves that evening with her wooden bowl, the one used at the portella.
5. Plane (24 June, two flights), map of the train journey, train. *Trento, 26 June 2026.*

Orsola listens to the water at Torre Verde, where the Adige used to run [L9]. The
picture of the Bregostane is framed low, to leave out the modern sanctuary.

**Help for the player.** Tapping the objective explains what to do; after a minute
on the same one a question mark appears. The menu goes back to the start of the
scene or of the game. The map (key M) shows the next place; when the chapter is
over, visited places can be tapped to go back.

## Arrival - the station

Playable, about one minute. Arrows show the way out of each place.

1. **Platform.** Jamie gets off the train. The "Trento" sign can be read.
2. **Hall.** The Feste Vigiliane totem: Jamie remembers grandma's stories. The
   mosaics on the wall [L12] are the first clue to the Cycle of the Months: he
   only notices that they look like a calendar.
3. **Station front.** The traffic officer: cross the square, then right and
   straight on, about one kilometre to Piazza Duomo. The poster shows the eagle.

## Scene 0 - Piazza Dante, the story starts [L9, L10; the moving water is INV]

The place that gives the prints a meaning: a park built where a river was.

1. **Piazza Dante.** Negrelli (north side, on the left) designed the Suez
   Canal: a man who moved waters. He came from Primiero, the valley of the
   Guane [L11]: grandma said he asked them for help [INV], while nobody asked
   when the Adige was moved. The first hint of the pact. Dante can be looked at too.
2. **The pond**, in the southern gardens. The Adigetto canal marked the old
   course of the Adige; it was covered in the 1950s and the pond was made.
   The water rises and falls by itself.
3. **The first prints** come out of the pond and head for the centre. Only
   water is noticed here; the boot sole is noticed in Piazza Duomo.

Chini's monument stands near the pond (the stele with the pre-Columbian head);
Negrelli's is the "Egyptian" one, two pillars with water between them.

**The road to Piazza Duomo:** across the square, along the Palazzo della
Regione, the gardens with the pond, down to the crossing. There **Palazzo
Galasso** [L6, optional] can be seen on the left, but the prints go right; then
Via Belenzani, Palazzo Geremia and the corner with the Eagle Fountain. Jamie
walks by himself and can be stopped at any time.

**The bookseller** [optional], out for a walk in the last stretch of Via Belenzani. A real person, who
gave his consent; name not written. He reads the back of a no-parking sign, invites Jamie to his bookshop in
Via San Martino and, if the Salvanèl is there, says he has seen that dog in a book of legends.

**The guide.** The game is also a guide to Trento: a small "i" marks the places
with two quick notes, collected in the notebook with their source.

**The people.** 60 passers-by plus the main cast, each kind with ten phrases
picked at random (`js/chatter.js`, `js/people.js`). Tap them to hear one.

Kept for chapter 3, from the first prototype: Dante speaking to those who
honour the pact ("The water you see is not the water that flows"), the
reflection of the veiled figure in the pond, the cistern under the gardens.

## Scene 1 - Piazza Duomo, the prints

Bells ring. Wet prints cross the dry porphyry. The player moves freely.
Jamie is alone: Alice is met only in scene 7, by phone, and the little dog
shows up when Jamie carries the milk.

- **Jamie** - IT: Eccole. Le stesse impronte di piazza Dante.
  EN: Here they are. The same prints as in Piazza Dante.
- **Look at the prints** - IT: Ma guarda bene: è la suola di uno scarpone.
  EN: But look closely: that is the sole of a hiking boot.
  *(clue 1)*
- **Old lady** (she returns in scene 4) - IT: Ho visto una donna d'acqua vicino alla fontana. Bellissima. E di fretta.
  EN: I saw a woman of water by the fountain. Beautiful. And in a hurry.
- **Eagle Fountain**, at the corner of Via Belenzani, behind the Neptune: the
  woman of water stopped there. A click opens the large picture.
- **Brazilian tourist, a woman with a small dog** - IT: Moço, onde fica a estação? Finalmente uno che mi capisce!
  EN: Moço, onde fica a estação? At last, someone who understands me!

## Scene 2 - The portella [L4, L5; its place in the city is INV]

Jamie buys milk at the stall and leaves it with bread at the small opening of
the arched door behind the Neptune, in Piazza Duomo. The little dog waits there.
Minigame: keep the bowl level until it is on the doorstep.

- **Jamie** - IT: Nonna diceva: prima si lascia, poi si chiede.
  EN: Grandma used to say: first you leave something, then you ask.
- **Salvanèl** - IT: Latte! Erano anni. Per gli altri sono un cagnolino. Tu hai rispettato il patto: tu mi vedi.
  EN: Milk! It has been years. To the others I am a little dog. You kept the pact: you can see me.
- **Jamie** - IT: E perché proprio un cane?
  EN: Why a dog, of all things?
- **Salvanèl** - IT: Perché le Bregostane hanno paura solo dei cani.
  EN: Because dogs are the only thing Bregostane fear.

**New ability:** double view (the eye button, or Q). Jamie's eyes or the
Salvanèl's eyes. Through the Salvanèl the city goes dark and what is magic
shines. "Milk for eyes: I lend you mine."

How it is used in this scene:

1. **The prints** shine, but little: "Like a dying light bulb" *(quiet clue:
   they do not come from a real Anguana)*.
2. **The Neptune**: real Anguane swim in the fountain, much brighter. With his
   own eyes Jamie sees only water.
3. **The Eagle Fountain**: the stone eagle opens one eye. "It wakes only when
   somebody is about to swear falsely" [INV, from L1]. End of the scene.

Passers-by see only a cute little red dog. The bowl minigame lasts eight
seconds and cannot be lost: if the milk spills there is no retry screen, the
Salvanèl licks it up and teases Jamie; his hint in scene 5 will be vaguer.

## Scene 3 - The petrified eagle [L1; the false oath is INV]

Corner of Via Belenzani, right after the eagle opens one eye.

1. **Two tales**, in any order. The lady with the big hat, seen here for the first time and only once the
   eagle has opened its eye, tells the guilty version, the child
   the innocent one. The first contains a murder: told plainly.
   - **Jamie** - IT: Due storie opposte. Ma in tutte e due l'aquila dice la verità.
     EN: Two opposite tales. But in both the eagle tells the truth.
2. **The nightingale** lands on the eagle. IT: Chi giura il falso, qui, si fa sentire.
   EN: Whoever swears falsely here will be heard.
3. **The veiled woman** says she is an Anguana and wants people driven from the
   river. Through the Salvanèl's eyes she does not shine. Three questions: the
   first two show she does not know her river and wants polenta *(clue)*; the
   third makes her swear.
4. **The oath.** The stone cracks. Bell minigame: ring three times when the
   circle closes; it cannot be lost. She shrinks *(clue 2)* and runs away.
   - **Salvanèl** - IT: Hai sentito la pietra? Quella non è acqua. È pelo bagnato.
     EN: Did you hear the stone? That is not water. That is wet fur.

Whenever something enters the notebook, a drawing of Jamie writing appears.

## Scene 4 - The chase, from Piazza Duomo to Piazza Fiera

Nine painted streets at dusk. Alice has not been met yet. Code: `js/chase.js`.

1. **Piazza Duomo.** She runs across the square, small and wet, and turns behind
   the tower. From here on there are prints and tufts of fur on the ground.
2. **Via Garibaldi, behind the cathedral, Via San Vigilio.** Jamie runs by
   himself; passers-by say what they have seen. Guide: Palazzo Pretorio, Duomo.
3. **The crossing.** Two trails. Through the Salvanèl's eyes only one shines: the
   dull one is hers. The other leads to a dark archway and a real Anguana *(optional)*:
   IT: Noi non lasciamo impronte così pesanti.
   EN: We do not leave such heavy footprints.
4. **Via Mazzini, the lady with the bread** *(clue 3, optional)*.
   IT: Da una settimana sparisce tutto. Pure la ciotola!
   EN: For a week now everything has vanished. Even the bowl!
5. **Hide and seek, three streets.** She peeks out of one of three corners. A
   wrong one costs nothing; the Salvanèl says left, right or close.
6. **Piazza Fiera.** Drums: the rehearsal for the Disfida. She slips into the
   crowd. Guide: Torrione Madruzziano.

[INV]: the meeting with the Anguana, portelle in the city, bowls left clean.

## Scene 5 - Piazza Fiera, the unmasking [L2, L8; the disguise is INV]

Rehearsal for the Disfida: Gobj in grey and black in a circle, at its centre
a Strozzera cooking the polenta, broom in hand, and the Ciusi in
yellow and red waiting. Code: `js/unmask.js`.

The square is an empty plate; the ring of benches, the flags and the pot on the fire are an overlay (`js/ring.js`), shown only
in this chapter, from the rehearsal until Jamie reaches the river.

1. **The people.** Gobj and Ciuso tell the two sides of the story.
   - **Gobj** - IT: Noi Gobj difendiamo strozzere e polenta da quindici secoli!
     EN: We Gobj have defended strozzere and polenta for fifteen centuries!
   - **Ciuso** - IT: E noi Ciusi da quindici secoli abbiamo fame!
     EN: And we Ciusi have been hungry for fifteen centuries!
2. **The final assault.** The Ciusi have fifty seconds (played in half the time)
   to break the human chain and reach the polenta. Jamie is one of the links: tap
   the hands that are giving way. It cannot be lost; no breach earns a coin, and
   it can be played again by talking to a Ciuso. Code: `js/chain.js`.
   While the chain is watched, the veiled woman slips in **under the legs** *(clue)*.
   The chain that holds only hand in hand is the image of the pact: it returns in
   the finale, with Ciusi and Gobj in one circle.
3. **The Strozzera** gives Jamie a portion, as bait.
   IT: Manca una porzione. E stavolta non sono stati i Ciusi.
   EN: A portion is missing. And this time it was not the Ciusi.
4. **The encounter.** First person, three tools, nine spots. A wrong pick costs
   nothing: she laughs and covers that spot for a turn. Every second mistake the
   Salvanèl recalls a clue; the one about the bread only if Jamie found it.
5. **Unmasked.** She takes the plate. IT: Mi hanno promesso pane tutti i giorni.
   EN: They promised me bread every day.

| Tool | Spot | Result |
|---|---|---|
| Bell | Veil (top row) | Long furry ears pop out |
| Photo | Boots (bottom row) | Hiking boots under the dress |
| Polenta | Hands (middle row, sides) | She grabs it, the disguise falls |

## Scene 6 - What she wanted [L3; the man in the dark suit is INV]

Told as a shadow theatre, three pictures. Code: `js/choice.js`.

1. **Banished.** IT: Ai tempi del Concilio ci bandirono tutte.
   EN: In the days of the Council they banished us all.
2. **Hunger.** The legend itself says they starved in the cracks of the rock.
   IT: Tante sono morte di fame. Io no. Io ho imparato a rubare.
   EN: Many starved. I did not. I learned to steal.
3. **The bread.** IT: Pane tutti i giorni, se vi facevo odiare le Anguane.
   EN: Bread every day, if I made you hate the Anguane.
4. **The sensor**, with a label: *A. Thomasi, UNITN, Mesiano*.

**Choice.** The Strozzera gives Jamie his own portion; the circle is closed.

- **Give her the polenta** (`choice: "bread"`). She remembers it: she helps in
  chapter 4. IT: Prima si lascia, poi si chiede. EN: First you leave, then you ask.
- **Open the circle** (`choice: "run"`). She runs. In chapter 4 Jamie is on his own.

Neither choice is a failure and the game does not comment on it.

## Scene 7 - The call, the ride, the river [INV]

Code: `js/ride.js`. Pictures from the bicycle and sensor prototypes.

1. **The sensor.** Jamie turns it round and rubs off mud and fur. The small screen
   shows the river going up and down: the same breath as the fountain in Nova
   Trento. That is why he calls, and because the man in the dark suit did not want
   anybody to listen. He dials the number by hand: 7 1875, invented (7 the sensor,
   1875 the year of the ship). Code: `js/call.js`.
2. **The call.** Split screen: Jamie in Piazza Fiera, Alice by the river. The last
   wave is coming and she cannot measure it without number seven. She sends him to
   her friend Elia, in Piazza Duomo, for his electric bike.
3. **The walk back.** Via Mazzini, Via San Vigilio. The lady of the bread asks for
   help with her bag *(optional, +2 fiorini, a clue about her tap)*.
   IT: Acqua che va e viene, qualcuno la tiene.
   EN: Water that comes and goes: somebody holds it. [the proverb is INV]
   At her door she also gives him a piece of bread, "for someone who keeps the door
   shut": it is for the hermit of chapter 2, scene 4.
4. **Elia**, on the left by the portella, does not lend his bike to strangers. Jamie
   calls Alice back, on speaker. IT: Mi devi due pizze. EN: You owe me two pizzas.
5. **The ride.** Three aerial views along the Fersina. The last wave runs down the
   river and Jamie has to catch it before it reaches Alice. A tap rings and pushes:
   each push uses one notch of battery, calm pedalling charges it. People ahead step
   aside at the bell; without it he brakes. Too late: ride again, or go on.
   Caught (`wave: true`): one wave every seven minutes, somebody closes and opens
   the water. Chapter 2 can use this proof.
6. **The riverside.** Alice is already by the sensor; Jamie comes down the stairs with the Salvanèl, whom she sees as a dog. Guide: the Fersina.
7. **The river stops.** Silence. IT: Il fiume... si è fermato.
   EN: The river... it has stopped. End of chapter 1.

## Assets

| Needed | Status |
|---|---|
| Piazza Duomo, eagle close-up, Piazza Fiera, 12 street plates | Ready, sources to verify |
| Jamie, dog, Salvanèl, old lady, Bregostana (both) | Ready |
| Prints, nightingale, stone crack, sensor | Made in code |
| Ciusi (12), Gobj (12), Strozzera, tug of war | Ready |
| Bike with Jamie alone, Salvanèl in the basket | Ready |

## Done when

- It can be finished with no clue, with one and with all three.
- It works on a phone held upright.
- It is fully playable in Italian and in English.
- Closing the page and coming back resumes from the last scene.

## Exploring, not following

- Ways out and the next thing to do are pointed at only after 20 seconds in the
  same place, or when the pointer passes over them. Asking for help shows them too.
- The blue (i) shows only under the pointer, or when Jamie walks below it. On a
  phone the first tap finds it, the second reads it.
- A note already read is not read again: only the name of the place shows, the
  text stays in the notebook.
- Nobody noticeable appears in more than one place without a reason.

## Life along the Fersina

Grey heron (photographed on the urban stretch of the Fersina), mallards, barbels
under the surface, and a dipper, which lives only on clean running water: it is the
last to fly away, when the river stops. That the dipper is found on the Fersina
itself is still to be checked.
Sources: [Maiolini, 2008](https://openpub.fmach.it/retrieve/e1dbfeaa-600d-4ac9-e053-1705fe0a1c61/2008%20NA%20Oss%20-%20Maiolini.pdf),
[Il Dolomiti, i barbi](https://www.ildolomiti.it/blog/sergio-ferrari/i-barbi-venivano-cucinati-i-malati-e-ora-sono-cacciati-dagli-aironi-delle-dame),
[ilmeteo.net, il merlo acquaiolo](https://www.ilmeteo.net/notizie/scienza/sorprendenti-abilita-merlo-acquaiolo-tuffatore-provetto-nei-nostri-corsi-d-acqua.html).
