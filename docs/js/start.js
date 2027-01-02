// The last file: the first place is opened and the page starts to listen.
const here = PLACES[G.place] || PLATFORM; here.player = G.x ? { x: G.x, y: G.y } : here.start; scene = new Scene($("c"), here, UI); scene.aim = aim;
scene.ready.then(async () => { if (!G.opened) await openingRest(); scene.ahead(); }); // the next places arrive while playing
 scene.dtBark = 1 / 60;
$("talk").onclick = e => { if (!e.target.closest("#options")) UI.advance(); };
$("skip").onclick = openingEnd;
$("eyes").onclick = () => { look(!scene.eyes); $("eyes").blur(); };
addEventListener("keydown", e => { if (e.key.toLowerCase() === "q" && !e.repeat && !e.ctrlKey && !e.metaKey) look(!scene.eyes); });
for (const k of ["map", "book", "bag", "menu", "goal"]) $(k).onclick = () => { const p = k === "goal" ? "help" : k; if (opening >= 0 && k !== "menu") return; if (open && !PAUSES.includes(open)) return; if (!open && (UI.panel || UI.queue.length || UI.choice) && k !== "menu") return; Panel.toggle(p); $(k).blur(); };
addEventListener("keydown", e => { if (e.key === "Escape" && PAUSES.includes(open)) Panel.toggle(open); if (e.key.toLowerCase() === "i" && !UI.busy() && !e.ctrlKey && !e.metaKey) Panel.toggle("bag"); if (e.key.toLowerCase() === "m" && !UI.busy() && !e.ctrlKey && !e.metaKey) Panel.toggle("map"); if (open === "book" && e.key.startsWith("Arrow")) { e.preventDefault(); Book.turn(e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1); } });
addEventListener("pagehide", save);
if (G.friend) scene.joined("salvanel"); Start.keep(); hud(); if (G.end) panel("end"); else panel("start"); if (/^#(fumetti|comics)$/.test(location.hash)) { Pages.from = G.end ? "end" : "start"; panel("comics"); }
