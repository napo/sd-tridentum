# Chapter 1 - Wet footprints / Impronte bagnate

Script for `chapter-1.html`. Numbers like [L1] point to the entries in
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
| Old lady's shopping (scene 4) | +2 | |
| Hint from the stall keeper (scene 5, optional) | | -1 |
| A portion of polenta (scene 5) | | -1 |

## Opening [Orsola and Jamie are INV]

Three pictures, can be skipped: grandma on the bench in Nova Trento, the
plane, the train (with the map from Verona to Trento). Grandma tells that Orsola was called a witch because she
listened to the water and said the pact was broken. Jamie leaves for Trento.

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
- **Old lady** (she returns in scenes 3 and 4) - IT: Ho visto una donna d'acqua vicino alla fontana. Bellissima. E di fretta.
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

## Scene 3 - The petrified eagle [L1]

Two people argue in front of the fountain. The player hears both, in any order.

- **Old woman** - IT: Lo Scanda aveva ucciso la moglie. Giurò il falso, e l'aquila diventò di pietra. Così seppero che mentiva.
  EN: Scanda had killed his wife. He swore falsely, and the eagle turned to stone. That is how they knew he was lying.
- **Child** - IT: No! Era innocente! L'aquila è diventata di pietra per salvarlo!
  EN: No! He was innocent! The eagle turned to stone to save him!
- **Jamie** - IT: Due storie opposte. Ma in tutte e due l'aquila dice la verità.
  EN: Two opposite stories. But in both of them the eagle tells the truth.

A nightingale lands on the eagle and sings. The veiled figure is there.

- **Nightingale** - IT: Chi giura il falso, qui, si fa sentire.
  EN: Whoever swears falsely here will be heard.
- **Veiled figure** - IT: Sono un'Anguana! Lo giuro sull'acqua! Gli uomini hanno rotto il patto, scacciateli dal fiume!
  EN: I am an Anguana! I swear it on the water! Men broke the pact, drive them from the river!

The stone cracks. The Salvanèl shakes his bell: she shrinks *(clue 2)* and
runs away towards Via Garibaldi.

- **Salvanèl** - IT: Hai sentito la pietra? Quella non è acqua. È pelo bagnato.
  EN: Did you hear the stone? That is not water. That is wet fur.

## Scene 4 - The chase, from Piazza Duomo to Piazza Fiera

Existing walk animation, with Jamie and the little dog only: Alice has not
been met yet. Plates are tinted to match the dusk of Piazza Duomo.
Four stops are played, the other eight can be skipped.

1. **Via Garibaldi.** Switch to the Salvanèl's view to find the prints.
2. **Crossing in Via San Vigilio.** Two trails: one of water, one of water
   and boot treads. Choosing the wrong one leads to a real Anguana, who sends
   Jamie back with a gift line:
   IT: Noi non lasciamo impronte così pesanti.
   EN: We do not leave such heavy footprints.
3. **Via Mazzini.** The old lady with the shopping bag.
   IT: Lascio il pane nella portella ogni sera. Da una settimana sparisce tutto. Pure la ciotola.
   EN: I leave bread in the portella every evening. For a week now everything has vanished. Even the bowl.
   *(clue 3)*
4. **Arrival in Piazza Fiera.** Lights, drums, people in costume.

## Scene 5 - Piazza Fiera, the unmasking [L2, L8; the disguise is INV]

Rehearsal for the Disfida. Gobj in grey and black, Ciusi in yellow and red,
the Strozzere at the cauldron. One figure does not belong.

- **Gobj** - IT: Noi difendiamo la polenta da millecinquecento anni.
  EN: We have been defending the polenta for fifteen hundred years.
- **Ciuso** - IT: E noi da millecinquecento anni abbiamo fame.
  EN: And we have been hungry for fifteen hundred years.
- **Strozzera** - IT: Manca una porzione. E stavolta non sono stati i Ciusi.
  EN: A portion is missing. And this time it was not the Ciusi.

**Encounter.** First-person grid. Three tools, nine spots. A wrong pick costs
nothing but changes the scene: she moves, laughs, hides that spot for a turn.
After two mistakes the Salvanèl recalls a clue the player has actually found.

| Tool | Spot | Result |
|---|---|---|
| Bell | Veil | The veil falls, long furry ears |
| Photo | Boots | Hiking boots under the dress |
| Polenta | Hand | A clawed, hungry hand |

Last frame: `bregostana.webp` becomes `bregostana-revealed.webp`.

## Scene 6 - What she wanted [L3; the hired sabotage is INV]

- **Bregostana** - IT: Ci hanno scacciate ai tempi del Concilio. Nelle grotte non c'era niente da mangiare.
  EN: They drove us out in the days of the Council. There was nothing to eat in the caves.
- **Bregostana** - IT: Un uomo vestito di scuro mi ha promesso pane tutti i giorni. Dovevo solo farvi odiare le Anguane. E rubare questi.
  EN: A man in a dark suit promised me bread every day. I only had to make you hate the Anguane. And steal these.

She drops a water sensor with a label: *A. Thomasi - DICAM Mesiano*.

**Choice, with consequences:**

- **Give her the polenta.** Costs the portion. She remembers it: she helps in
  chapter 4.
- **Let her run.** The portion is kept. In chapter 4 Jamie is on his own.

Neither choice is a failure and the game does not comment on it.

## Scene 7 - The call

Jamie dials the number on the label.

- **Alice** - IT: I miei sensori sulla Fersina stanno impazzendo. E tu chi sei?
  EN: My sensors on the Fersina are going crazy. And who are you?

Jamie leaves alone by bike, the Salvanèl in the basket. End of chapter 1.

## Assets

| Needed | Status |
|---|---|
| Piazza Duomo, eagle close-up, Piazza Fiera, 12 street plates | Ready, sources to verify |
| Jamie, dog, Salvanèl, old lady, Bregostana (both) | Ready |
| Prints, nightingale, stone crack, sensor | Made in code |
| Gobj, Ciuso, Strozzera | **Missing.** Recoloured sprites until then |
| Bike with Jamie alone | Ready, drop Alice's sprite |

## Done when

- It can be finished with no clue, with one and with all three.
- It works on a phone held upright.
- It is fully playable in Italian and in English.
- Closing the page and coming back resumes from the last scene.
