// "Privacy and cookies": what the game keeps, where, and how to delete it. If a cookie, a statistic or a file from another site is ever added, this page must change first.
Object.assign(TEXT, {
  prvTitle: ["Privacy e cookie", "Privacy and cookies"], prvWipe: ["Cancella i dati del gioco", "Delete the game's data"], prvSure: ["Cancellare tutto? Non si può annullare.", "Delete everything? This cannot be undone."]
});
const PRIVACY = [
  [["In breve", "In short"], ["Il gioco non usa cookie, non ha pubblicità e non raccoglie statistiche. Non chiede il nome, l'email o la posizione. Per questo non trovi il solito avviso con «Accetta».", "The game uses no cookies, has no adverts and collects no statistics. It does not ask for your name, email or position. That is why you do not see the usual notice with “Accept”."]],
  [["Che cosa resta nel tuo browser", "What stays in your browser"], ["La partita, i salvataggi e la lingua che hai scelto. Servono solo a riprendere da dove eri rimasto. Stanno nella memoria del browser (localStorage e sessionStorage), sul tuo dispositivo, finché non li cancelli: nessuno li riceve.", "Your game, your saves and the language you chose. They are only there to let you go on from where you were. They are in the memory of the browser (localStorage and sessionStorage), on your device, until you delete them: nobody receives them."]],
  [["Chi ospita il sito", "Who hosts the site"], ["Le pagine sono su GitHub Pages. Come ogni sito, GitHub riceve l'indirizzo IP di chi si collega e lo conserva per motivi di sicurezza. Chi ha fatto il gioco non vede questi dati.", "The pages are on GitHub Pages. Like any site, GitHub receives the IP address of whoever connects, and keeps it for security reasons. The maker of the game does not see these data."], ["Informativa di GitHub", "GitHub's privacy statement"], "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"],
  [["I collegamenti", "The links"], ["Le fonti e i crediti portano ad altri siti. Lì valgono le loro regole, ma solo se tocchi il collegamento.", "The sources and the credits lead to other sites. Their rules apply there, but only if you tap the link."]],
  [["Domande", "Questions"], ["Il gioco è di Maurizio Napolitano. Puoi scrivergli qui, in una pagina pubblica: non metterci dati personali.", "The game is by Maurizio Napolitano. You can write to him here, on a public page: do not put personal data in it."], ["GitHub", "GitHub"], "https://github.com/napo/sd-tridentum/issues"]
];
Pages.privacy = (b, button) => {
  b.className = "paper"; const add = (tag, text) => { const e = document.createElement(tag); e.textContent = text; b.appendChild(e); return e; }; add("h1", t("prvTitle"));
  for (const [q, a, name, url] of PRIVACY) { add("h2", q[G.lang]); const p = add("p", a[G.lang]); if (url) { p.append(" "); const l = document.createElement("a"); l.textContent = name[G.lang]; l.href = url; l.target = "_blank"; l.rel = "noopener"; p.appendChild(l); } }
  let sure = false; const w = button("prvWipe", () => { if (!sure) { sure = true; w.textContent = t("prvSure"); setTimeout(() => { sure = false; if (w.isConnected) w.textContent = t("prvWipe"); }, 5000); return; } Privacy.wipe(); }); w.classList.add("quiet"); button("close", () => panel(Pages.from || "menu"));
};
const Privacy = {
  // Only the keys of this game: other pages of the same author may live at the same address.
  wipe() { removeEventListener("pagehide", save); for (const s of ["localStorage", "sessionStorage"]) try { const m = window[s]; for (const k of Object.keys(m)) if (k.startsWith("sd-tridentum")) m.removeItem(k); } catch (_) {} location.href = location.pathname; }
};
