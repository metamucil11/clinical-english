/* Main application: routing, menu, vocabulary test, review, settings. Screens in Spanish. */
(function (root) {
  "use strict";
  const { el, clear, append, shuffle, am, rich, button, progressBar } = root.UI;
  const AM = root.AM, Store = root.Store, Ex = root.Exercises;
  const app = document.getElementById("app");
  const LESSONS = (root.LESSONS || []).slice().sort((a, b) => a.number - b.number);

  // ---------- Vocabulary lookup ----------
  const VOCAB = {}; const VOCAB_BY_AM = {};
  LESSONS.forEach(L => (L.vocab || []).forEach(v => { v.lessonId = L.id; VOCAB[v.id] = v; const k = AM.normalizeAm(v.am); if (!VOCAB_BY_AM[k]) VOCAB_BY_AM[k] = v; }));
  function words(ids) { return (ids || []).map(id => VOCAB[id]).filter(Boolean); }
  function lessonById(id) { return LESSONS.find(L => L.id === id); }
  function allWordsUpTo(lesson) { return LESSONS.filter(L => L.number <= lesson.number).flatMap(L => L.vocab || []); }
  function lookupWord(text, lesson) {
    const gloss = (lesson && lesson.sections.story && lesson.sections.story.episode && lesson.sections.story.episode.glossary) || {};
    const tryKey = k => VOCAB_BY_AM[k] || VOCAB_BY_AM[AM.homophoneFold(k)];
    for (const c of AM.wordCandidates(text)) {
      if (gloss[c]) return { am: c, en: gloss[c], gloss: true };
      const v = tryKey(c);
      if (v) return v;
      if ((root.DICTIONARY || {})[c]) return { am: AM.showWord(c, root.DICTIONARY[c]), en: root.DICTIONARY[c], gloss: true };
    }
    return null;
  }

  // ---------- Router ----------
  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const parts = h.split("/").filter(Boolean);
    applySettings();
    closePopover();
    if (root.Chapter) root.Chapter.leave();
    window.scrollTo(0, 0);
    if (!parts.length) return renderMenu();
    if (parts[0] === "lesson") { // #/lesson/<id> opens the lesson; /test is its vocabulary test
      const L = lessonById(parts[1]); if (!L) return renderMenu();
      if (parts[2] === "test") return renderLessonTest(L);
      return root.Chapter.open(app, L, [], { wordSpans });
    }
    if (parts[0] === "chapter") { // the four sections of a lesson (js/chapter.js, content/chapterNN.js)
      const L = lessonById(parts[1]);
      return L && root.Chapter.open(app, L, parts.slice(2), { wordSpans }) ? undefined : renderMenu();
    }
    if (parts[0] === "manual") { clear(app); const c = el("div"); app.appendChild(c); return root.Manual.render(c, parts[1], parts[2]); }
    if (parts[0] === "review") return renderCumulative();
    if (parts[0] === "later") return renderLater();
    if (parts[0] === "settings") return renderSettings();
    renderMenu();
  }
  function applySettings() {
    const s = Store.get().settings;
    document.documentElement.dataset.theme = s.dark === "dark" ? "dark" : s.dark === "light" ? "light" : "";
    document.documentElement.style.fontSize = (17 * (s.fontSize || 100) / 100) + "px";
  }

  // ---------- Main menu ----------
  const lessonProgress = L => root.Chapter.share(L);
  // Who the learner works with. content/kit.js reads this when the page loads and leaves out the other side.
  const SIDES = [["human", "Personas", "Pacientes y sus familias, en el hospital o el consultorio."], ["vet", "Animales", "Dueños y sus animales, en la clínica veterinaria."], ["both", "Los dos", "Todas las conversaciones, del hospital y de la clínica."]];
  function sidePicker() {
    const now = Store.setting("track") || "both";
    return el("div.sidepick", el("span.small.muted", "Trabajo con: "), SIDES.map(([k, label, what]) => el("button.btn.small" + (k === now ? ".primary" : ".secondary"), { type: "button", title: what, "aria-pressed": String(k === now), onclick: () => { if (k === now) return; Store.setting("track", k); location.reload(); } }, label)),
      el("p.small.muted", SIDES.find(x => x[0] === now)[2] + " Las conversaciones con compañeros de trabajo están en todas las lecciones."));
  }
  function renderMenu() {
    clear(app);
    const card = L => el("li", el("a.lesson-card", { href: "#/lesson/" + L.id },
      el("div.panel", el("div.title", "Lección " + L.number + " · ", am(L.titleAm), " · " + L.titleEn),
        L.subtitleEn ? el("div.small", L.subtitleEn) : null,
        el("div.small.muted", (L.vocab || []).length + " palabras y frases" + (Store.test(L.id).mastered ? " · vocabulario dominado" : "")),
        progressBar(lessonProgress(L), "avance de la lección"))));
    append(app, el("h1", "Inglés para el hospital y la clínica"),
      el("p.muted", "Conversaciones con pacientes, dueños, familias y compañeros de trabajo: preguntar, entender la respuesta, explicar y dar indicaciones."),
      sidePicker(), el("ul.lesson-list", LESSONS.map(card)),
      el("p.small.muted.safety", "Este curso le ayuda a conversar, hacer preguntas y dar indicaciones de todos los días. Hablar dos idiomas no es lo mismo que ser intérprete: para un consentimiento, una noticia grave o cualquier cosa en la que un malentendido pueda hacer daño, pida un intérprete médico calificado. En el trabajo, siga siempre los protocolos de su centro."),
      el("div.menu-links", el("a.btn", { href: "#/manual" }, "Frases y tablas"), el("a.btn", { href: "#/review" }, "Repaso general"), el("a.btn", { href: "#/later" }, "Repasar después (" + Store.reviewLater().length + ")"), el("a.btn", { href: "#/settings" }, "Ajustes")),
      Store.memoryOnly() ? el("p.bad.small", "Aviso: este navegador no está guardando su avance (ventana privada o almacenamiento bloqueado). Guarde una copia desde Ajustes.") : null);
  }

  // ---------- The vocabulary test of a lesson ----------
  function crumbs(L, here) {
    return el("p.small.crumbs", el("a", { href: "#/" }, "Todas las lecciones"), " › ", el("a", { href: "#/lesson/" + L.id }, "Lección " + L.number), " › " + here);
  }
  function wordSpans(text, L) {
    const frag = document.createDocumentFragment();
    String(text).split(/(\s+)/).forEach(tok => {
      if (!tok.trim()) { frag.appendChild(document.createTextNode(tok)); return; }
      const sp = el("span.word", { onclick: e => showGloss(e.currentTarget, tok, L) }, tok); frag.appendChild(sp);
    });
    return frag;
  }
  let popover = null;
  function closePopover() { if (popover) { popover.remove(); popover = null; } }
  function showGloss(anchor, tok, L) {
    closePopover();
    const v = lookupWord(tok, L);
    popover = el("div.popover", v ? el("div", el("div.am", v.am), el("div", v.en), root.UI.said(v), v.pos ? el("div.muted.small", v.pos) : null) : el("div.muted", "«" + tok.replace(/[?!.,;:]/g, "") + "» no está en las listas. Búsquela en Frases y tablas."), button("×", closePopover, "small secondary"));
    document.body.appendChild(popover);
    const r = anchor.getBoundingClientRect();
    popover.style.left = Math.max(8, Math.min(window.innerWidth - 310, r.left + window.scrollX)) + "px";
    popover.style.top = (r.bottom + window.scrollY + 6) + "px";
  }
  document.addEventListener("click", e => { if (popover && !popover.contains(e.target) && !e.target.classList.contains("word")) closePopover(); });

  // Whole-lesson test with a choice of length (all words, or a random sample).
  function testWithLength(c, L, opts) {
    const words = L.vocab || [];
    const sizeSel = el("select", el("option", { value: "all" }, "Las " + words.length + " palabras"), el("option", { value: "30" }, "30 al azar"), el("option", { value: "15" }, "15 al azar"));
    sizeSel.value = Store.setting("testSize") || "all";
    const box = el("div");
    const start = () => { Store.setting("testSize", sizeSel.value); const ws = sizeSel.value === "all" ? words : shuffle(words).slice(0, Number(sizeSel.value)); root.VocabTest.run(box, ws, Object.assign({ lessonId: L.id, allWords: allWordsUpTo(L) }, opts)); };
    append(c, el("p.muted", "Modo dominio: " + (Store.setting("mastery") !== false ? "activado" : "desactivado") + " (se cambia en Ajustes)."),
      el("div.task-actions", el("label", "Cuántas ", sizeSel), button("Empezar la prueba", start, "primary")), box);
  }
  function renderLessonTest(L) {
    clear(app); app.appendChild(crumbs(L, "Prueba de vocabulario"));
    const box = el("div"); app.appendChild(box);
    box.appendChild(el("h2", "Prueba de vocabulario de la lección"));
    testWithLength(box, L, { onDone: () => { location.hash = "#/lesson/" + L.id; } });
  }

  // ---------- Cumulative review ----------
  function renderCumulative() {
    clear(app);
    const checks = LESSONS.map(L => el("label", el("input", { type: "checkbox", value: L.id, checked: true }), " ", am(L.titleAm), " · " + L.titleEn + " (" + (L.vocab || []).length + ")"));
    const box = el("div");
    const modeSel = el("select", el("option", { value: "test" }, "Prueba (preguntas variadas)"), el("option", { value: "cards" }, "Tarjetas"));
    append(app, el("h2", "Repaso general"), el("p", "Elija las lecciones y empiece."), el("div.settings", checks), el("div.task-actions", el("label", "Modo ", modeSel),
      button("Empezar", () => { const ids = checks.filter(l => l.querySelector("input").checked).map(l => l.querySelector("input").value); const ws = LESSONS.filter(L => ids.includes(L.id)).flatMap(L => L.vocab || []); if (modeSel.value === "test") root.VocabTest.run(box, ws, { title: "Prueba general", allWords: ws }); else root.Flashcards.run(box, ws, { title: "Tarjetas de repaso" }); box.scrollIntoView(); }, "primary")), box);
  }
  function renderLater() {
    clear(app);
    const ws = words(Store.reviewLater());
    append(app, el("h2", "Repasar después"), el("p.muted", "Palabras: " + ws.length + ". Son las que usted guarda desde las tarjetas y las pruebas."));
    const box = el("div");
    append(app, el("div.task-actions", button("Tarjetas", () => root.Flashcards.run(box, ws, { title: "Repasar después" }), "primary"), button("Prueba", () => root.VocabTest.run(box, ws, { title: "Prueba: repasar después", allWords: LESSONS.flatMap(L => L.vocab || []) }), "primary"),
      button("Vaciar la lista", () => { if (confirm("¿Quitar todas las palabras de «Repasar después»?")) { Store.reviewLater(Store.reviewLater(), true); renderLater(); } }, "secondary")),
      ws.length ? el("ul.wordlist", ws.map(w => el("li", am(w.am), " — " + w.en, " ", button("quitar", () => { Store.reviewLater(w.id, true); renderLater(); }, "small secondary")))) : null, box);
  }

  // ---------- Settings ----------
  function renderSettings() {
    clear(app);
    const s = Store.get().settings;
    const chk = (key, label) => el("label", el("input", { type: "checkbox", checked: !!s[key], onchange: e => { Store.setting(key, e.target.checked); applySettings(); } }), label);
    const darkSel = el("select", { onchange: e => { Store.setting("dark", e.target.value); applySettings(); } }, el("option", { value: "auto" }, "Como el sistema"), el("option", { value: "light" }, "Claro"), el("option", { value: "dark" }, "Oscuro")); darkSel.value = s.dark || "auto";
    const size = el("input", { type: "range", min: 85, max: 150, step: 5, value: s.fontSize || 100, oninput: e => { Store.setting("fontSize", Number(e.target.value)); applySettings(); sizeLabel.textContent = e.target.value + "%"; } });
    const sizeLabel = el("span", (s.fontSize || 100) + "%");
    const file = el("input", { type: "file", accept: ".json,application/json", onchange: e => { const f = e.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => { try { Store.importJSON(rd.result); status.textContent = "Avance importado."; status.className = "ok"; } catch (err) { status.textContent = "No se pudo importar: " + err.message; status.className = "bad"; } }; rd.readAsText(f); } });
    const status = el("p");
    append(app, el("h2", "Ajustes"),
      el("div.panel.settings", el("h3", "Pantalla"), chk("showTr", "Mostrar la pronunciación escrita (UÍL-cher)"), chk("showEn", "Mostrar la traducción de los ejemplos en las tarjetas"), el("label", "Tema ", darkSel), el("label", "Tamaño del texto ", size, sizeLabel), el("h3", "Con quién trabaja"), sidePicker()),
      el("div.panel.settings", el("h3", "Aprendizaje"), chk("mastery", "Modo dominio en las pruebas (repetir las que falla hasta acertarlas todas)")),
      el("div.panel.settings", el("h3", "Avance"), el("p.muted.small", "Su avance se guarda solo en este navegador. De vez en cuando guarde una copia; sirve también para pasarlo a otra computadora."),
        el("div.task-actions", button("Guardar una copia", () => { const blob = new Blob([Store.exportJSON()], { type: "application/json" }); const a = el("a", { href: URL.createObjectURL(blob), download: "ingles-medico-avance-" + new Date().toISOString().slice(0, 10) + ".json" }); document.body.appendChild(a); a.click(); a.remove(); status.textContent = "Copia descargada."; status.className = "ok"; }, "primary"),
          el("label.btn", "Cargar una copia ", file),
          button("Borrar mi avance", () => { if (confirm("¿Borrar TODO su avance en este navegador? No se puede deshacer. Si quiere una copia, guárdela antes.")) { Store.reset(); applySettings(); status.textContent = "Avance borrado."; status.className = "ok"; } }, "bad")), status));
  }

  window.addEventListener("hashchange", route);
  route();
})(window);
