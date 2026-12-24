/* Flashcard deck with a 5-box Leitner system. */
(function (root) {
  "use strict";
  const { el, clear, append, shuffle, am, button } = root.UI;
  const Store = root.Store;

  // words: array of vocab items. opts: { title, onDone, filter, tag: word => its "new" or "review" label }
  function run(container, words, opts) {
    opts = opts || {};
    clear(container);
    if (!words.length) { container.appendChild(el("p.muted", "No hay palabras en este grupo.")); if (opts.onDone) container.appendChild(button("Continuar", opts.onDone)); return; }
    let direction = Store.setting("cardDir") || "am-en";
    let filter = opts.filter || "all";
    let deck = [], idx = 0, flipped = false, knew = 0, missed = 0, done = false;

    const dirSel = el("select", { onchange: e => { direction = e.target.value; Store.setting("cardDir", direction); build(); } },
      el("option", { value: "am-en" }, "Inglés → español"), el("option", { value: "en-am" }, "Español → inglés"), el("option", { value: "mixed" }, "Mezclado"));
    dirSel.value = direction;
    const filtSel = el("select", { onchange: e => { filter = e.target.value; build(); } },
      el("option", { value: "all" }, "Todas"), el("option", { value: "missed" }, "Solo las que fallé"), words.some(w => w.needsReview) ? el("option", { value: "review" }, "Solo por confirmar") : null);
    if (filter === "review" && !words.some(w => w.needsReview)) filter = "all";
    filtSel.value = filter;
    const bar = el("div.deck-bar", el("label", "Dirección ", dirSel), el("label", "Mostrar ", filtSel));
    const counter = el("span.counter");
    const card = el("div.card", { tabindex: 0, role: "button", "aria-label": "Tarjeta. Barra espaciadora para voltearla." });
    const label = w => opts.tag ? el("div.card-tag", opts.tag(w)) : null;
    const front = el("div.card-face.front"), back = el("div.card-face.back");
    append(card, front, back);
    const knewBtn = button("La sabía ✓", () => rate(true), "ok");
    const missBtn = button("No la sabía ✗", () => rate(false), "bad");
    const prevBtn = button("◀", () => go(-1), "secondary small");
    const nextBtn = button("▶", () => go(1), "secondary small");
    const actions = el("div.card-actions", prevBtn, missBtn, knewBtn, nextBtn);
    const hint = el("p.muted.small", "Toque la tarjeta (o la barra espaciadora) para voltearla · ← → para moverse · S = la sabía, N = no la sabía, E = escuchar");
    const summary = el("div.summary", { hidden: true });
    append(container, opts.title ? el("h3", opts.title) : null, bar, counter, card, actions, hint, summary);

    function build() {
      let ws = words;
      if (filter === "missed") ws = words.filter(w => Store.leitner(w.id).missed > 0 || Store.leitner(w.id).box <= 1 && Store.leitner(w.id).seen > 0);
      if (filter === "review") ws = words.filter(w => w.needsReview);
      // Leitner order: lower boxes first, due first
      deck = ws.map(w => ({ w, L: Store.leitner(w.id), side: direction === "mixed" ? (Math.random() < 0.5 ? "am-en" : "en-am") : direction }));
      deck.sort((a, b) => (a.L.box - b.L.box) || (a.L.due - b.L.due));
      deck = shuffle(deck.slice(0, 8)).concat(deck.slice(8));
      idx = 0; knew = 0; missed = 0; done = false; summary.hidden = true;
      show();
    }
    function show() {
      flipped = false; card.classList.remove("flipped");
      if (!deck.length) { front.textContent = ""; clear(front).appendChild(el("p.muted", "Ninguna palabra con este filtro.")); counter.textContent = ""; return; }
      const d = deck[idx]; const w = d.w; const L = Store.leitner(w.id);
      counter.textContent = "Tarjeta " + (idx + 1) + " de " + deck.length + " · nivel " + L.box + "/5";
      clear(front); clear(back);
      const showTr = Store.setting("showTr"), showEn = Store.setting("showEn");
      // The picture goes with the Spanish, so it never gives away an English word that is being asked.
      const art = root.Scenes ? root.Scenes.word(w.am) : null, pic = art ? el("div.card-pic", art) : null; card.classList.toggle("haspic", !!pic);
      if (d.side === "am-en") {
        append(front, label(w), el("div.big.am", w.am), w.needsReview ? root.UI.reviewMark(w) : null);
        append(back, pic, el("div.am.medium", w.am), showTr && w.tr ? el("div.tr", w.tr) : null, el("div.en", w.en), el("div.pos.muted", w.pos || ""),
          w.example ? el("div.example", am(w.example.am), showEn ? el("div.muted.small", w.example.en) : null) : null, w.note ? el("div.note.small", root.UI.rich(w.note)) : null);
      } else {
        append(front, label(w), pic, el("div.big.en", w.en), w.pos ? el("div.pos.muted", w.pos) : null);
        append(back, el("div.big.am", w.am), showTr && w.tr ? el("div.tr", w.tr) : null, w.example ? el("div.example", am(w.example.am), showEn ? el("div.muted.small", w.example.en) : null) : null, w.note ? el("div.note.small", root.UI.rich(w.note)) : null);
      }
      card.focus({ preventScroll: true });
    }
    function flip() { if (!deck.length) return; flipped = !flipped; card.classList.toggle("flipped", flipped); }
    function go(n) { if (!deck.length) return; idx = (idx + n + deck.length) % deck.length; show(); }
    function rate(k) {
      if (!deck.length) return;
      const d = deck[idx]; Store.rate(d.w.id, k); if (k) knew++; else missed++;
      d.rated = k;
      if (deck.every(x => x.rated !== undefined)) finish(); else { // move to next unrated
        let n = idx; for (let s = 0; s < deck.length; s++) { n = (n + 1) % deck.length; if (deck[n].rated === undefined) break; } idx = n; show();
      }
    }
    function finish() {
      done = true;
      const missedWords = deck.filter(x => x.rated === false).map(x => x.w);
      clear(summary); summary.hidden = false;
      append(summary, el("h4", "Grupo terminado"), el("p", "Sabía: " + knew + " · No sabía: " + missed),
        missedWords.length ? el("div", el("p", "Para repasar:"), el("ul.wordlist", missedWords.map(w => el("li", am(w.am), " — " + w.en))),
          button("Guardarlas para repasar después", () => { Store.reviewLater(missedWords.map(w => w.id)); summary.appendChild(el("p.ok", "Guardadas en «Repasar después».")); }, "secondary small")) : el("p.ok", "Las sabía todas."),
        button("Repetir el grupo", () => build(), "secondary"), opts.onDone ? button("Continuar", opts.onDone) : null);
      summary.scrollIntoView({ block: "nearest" });
    }
    card.addEventListener("click", flip);
    card.addEventListener("keydown", e => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      else if (e.key.toLowerCase() === "e") { const s = (flipped ? back : front).querySelector(".speak"); if (s) s.click(); }
      else if (e.key.toLowerCase() === "s") rate(true);
      else if (e.key.toLowerCase() === "n") rate(false);
    });
    build();
  }
  root.Flashcards = { run };
})(window);
