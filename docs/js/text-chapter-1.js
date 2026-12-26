// Player-facing texts of chapter 1: [Italian, English]. Keep each line within 80 characters.
const TEXT = {
  // interface
  title: ["Impronte bagnate", "Wet footprints"],
  start: ["Inizia", "Start"], resume: ["Riprendi", "Continue"], restart: ["Ricomincia", "Start again"],
  help: ["Muoviti con frecce o WASD, oppure tocca dove andare. E o tocco per parlare.", "Move with arrows or WASD, or tap where to go. E or tap to talk."],
  notebook: ["Taccuino", "Notebook"], close: ["Chiudi", "Close"], source: ["Fonte", "Source"], empty: ["Ancora nessun appunto.", "No notes yet."],
  mute: ["Suono acceso o spento", "Sound on or off"], next: ["Avanti", "Next"], full: ["Schermo intero", "Full screen"],
  endTitle: ["Fine della prima scena", "End of the first scene"],
  endText: ["Nella prossima, qualcuno berrà quel latte.", "In the next one, somebody will drink that milk."],
  // objectives
  oPrints: ["Guarda le impronte", "Look at the prints"], oWitness: ["Parla con la signora", "Talk to the old lady"],
  oCoin: ["Trova un fiorino per il latte", "Earn a fiorino for the milk"], oMilk: ["Compra il latte al banco", "Buy milk at the stall"],
  oPortella: ["Porta tutto alla portella, dietro la fontana", "Take it to the portella, behind the fountain"],
  // names
  jamie: ["Jamie", "Jamie"], lady: ["Signora", "Old lady"], traveller: ["Turista", "Tourist"], officer: ["Vigile", "Traffic officer"], seller: ["Venditrice", "Stall keeper"], dog: ["Cagnolino", "Little dog"],
  // opening
  grandma: ["Nonna", "Grandma"], skip: ["Salta", "Skip"], oOpening: ["Nova Trento, Brasile", "Nova Trento, Brazil"], oFlight: ["In volo verso l'Italia", "Flying to Italy"], oTrain: ["Verso Trento", "On the way to Trento"],
  i1: ["Orsola non era una strega. Ascoltava l'acqua.", "Orsola was not a witch. She listened to the water."],
  i2: ["Disse che il patto era rotto. Nessuno le credette.", "She said the pact was broken. Nobody believed her."],
  i3: ["Allora vado a Trento, nonna. Glielo devo.", "Then I am going to Trento, grandma. I owe her that."],
  i4: ["Il viaggio dei miei bisnonni, al contrario.", "My great-grandparents' journey, the other way round."],
  i5: ["Arrivo per le Vigiliane. Comincio dalla piazza.", "I arrive for the Vigiliane. I start from the square."],
  // prints
  p1: ["Impronte bagnate. Ma non piove da tre giorni.", "Wet footprints. But it has not rained for three days."],
  p2: ["Un piede d'acqua... con la suola di uno scarpone?", "A foot made of water... with a hiking boot's sole?"],
  p3: ["Vanno dalla fontana verso l'aquila di pietra.", "They go from the fountain to the stone eagle."],
  p4: ["La suola è troppo pesante, per una creatura d'acqua.", "That sole is too heavy for a creature of water."],
  // witness
  w1: ["L'hai vista anche tu? Una donna d'acqua, bellissima.", "Did you see her too? A woman of water, beautiful."],
  w2: ["È passata di corsa quando è suonata l'Ave Maria.", "She ran past when the Ave Maria bell rang."],
  w3: ["Mia nonna, a quell'ora, chiudeva gli scuri.", "At that hour my grandma used to close the shutters."],
  w4: ["La mia invece lasciava pane e latte alla portella.", "Mine left bread and milk at the portella instead."],
  w5: ["Ce n'è una là dietro, oltre il Nettuno.", "There is one back there, past the Neptune."],
  // tourist: the first line stays in Portuguese on purpose
  t1: ["Moço, onde fica a estação?", "Moço, onde fica a estação?"],
  t2: ["Uma brasileira! Eu sou de Nova Trento!", "Uma brasileira! Eu sou de Nova Trento!"],
  t3: ["Finalmente! Da dove passo per la stazione?", "At last! Which way to the station?"],
  tA: ["Via Belenzani, poi a sinistra", "Via Belenzani, then left"], tB: ["Via Garibaldi, sempre dritto", "Via Garibaldi, straight on"], tC: ["Via Mazzini, fino in fondo", "Via Mazzini, to the end"],
  tOk: ["Obrigada! Prendi due fiorini, compatriota.", "Obrigada! Take two fiorini, my friend."],
  tGo: ["Obrigada! Corro, ho il treno!", "Obrigada! I must run, I have a train!"],
  tBack: ["Ho girato in tondo... era Via Belenzani, vero?", "I went in circles... it was Via Belenzani, right?"],
  tSorry: ["Desculpa! Sì, poi a sinistra.", "Desculpa! Yes, then left."],
  tOne: ["Un fiorino, dai. Almeno mi hai fatto ridere.", "One fiorino, then. At least you made me laugh."],
  // stall
  s1: ["Latte fresco! Un fiorino delle Vigiliane.", "Fresh milk! One Vigiliane fiorino."],
  sNo: ["Niente fiorini? Aiuta qualcuno: qui si fa così.", "No fiorini? Help somebody: that is how it works."],
  s2: ["È per una portella? Allora il pane lo offro io.", "Is it for a portella? Then the bread is on me."],
  s3: ["Ormai non lo fa più nessuno.", "Nobody does it any more."],
  s4: ["Attento a non rovesciarlo!", "Careful not to spill it!"],
  // officer: one hint for each objective
  h1: ["Quelle impronte? Guardi pure, ma non le calpesti.", "Those prints? Have a look, but do not step on them."],
  h2: ["La signora con la spesa ha visto tutto.", "The lady with the shopping bag saw everything."],
  h3: ["C'è una turista che cerca la stazione. Le dia una mano.", "There is a tourist looking for the station. Give her a hand."],
  h4: ["Il latte? Al banco a strisce, qui a destra.", "Milk? At the striped stall, over on the right."],
  h5: ["La portella? Dietro il Nettuno, a sinistra.", "The portella? Behind the Neptune, on the left."],
  bShowy: ["Che serata, tesoro!", "What a night, darling!"], bDogman: ["Buono, Argo!", "Easy, Argo!"], bMother: ["Shh... dorme.", "Shh... sleeping."],
  bBoy: ["Io tifo per i Ciusi!", "I cheer for the Ciusi!"], bGirl: ["E io per i Gobj!", "And I for the Gobj!"], bBoy2: ["Dov'è la polenta?", "Where is the polenta?"],
  // portella and dog
  e1: ["Una portella negli scuri. Vuota.", "A small opening in the shutter. Empty."],
  e2: ["Non posso bussare a mani vuote.", "I cannot knock with empty hands."],
  e3: ["Nonna diceva: prima si lascia, poi si chiede.", "Grandma used to say: first you leave, then you ask."],
  d1: ["Bau.", "Woof."], d2: ["Un cagnolino rosso. Con una piuma?", "A little red dog. With a feather?"], d3: ["Bau! (Guarda il latte.)", "Woof! (He stares at the milk.)"],
  a1: ["La Fontana dell'Aquila. Le impronte passano di qui.", "The Eagle Fountain. The prints go past here."],
  n1: ["Il Nettuno. L'acqua qui non si ferma mai.", "The Neptune. The water here never stops."],
  // remarks over the head
  bTourist: ["Estação... estação...", "Estação... estação..."], bSeller: ["Latte! Pane!", "Milk! Bread!"], bWitness: ["Era d'acqua, giuro!", "She was water, I swear!"], bDog: ["Bau!", "Woof!"],
  // notebook
  nPrints: ["Indizio: impronte d'acqua con la suola di uno scarpone.", "Clue: prints of water with the sole of a hiking boot."],
  nWitness: ["Una donna d'acqua è fuggita al suono dell'Ave Maria.", "A woman of water fled when the Ave Maria bell rang."],
  nAve: ["In Val di Fassa si racconta che, dopo l'Ave Maria della sera, nessuno osasse uscire di casa per paura delle Bregostane.", "In Val di Fassa they tell that nobody dared to leave home after the evening Ave Maria, for fear of the Bregostane."],
  nPortella: ["Negli scuri delle vecchie case c'è un'apertura: da lì si lasciava da mangiare alle Vivane, per ringraziarle dell'aiuto. In città, invece, l'abbiamo immaginata noi.", "Old houses have a small opening in the shutters: people left food there for the Vivane, to thank them. The one in the city is our own invention."]
};
