/* Lessons in four sections: Words and phrases, The encounter, How to say it, Your turn to talk.
   (The engine of the Spanish and Amharic courses. Here the screens are in Spanish and English is learned.)
   Content is registered in window.CHAPTERS by content/kit.js: sections > groups > units (parts) > steps.
   In the data, "am" is the text in English (the language learned) and "en" is its Spanish translation.
   Those names come from the first course, so that the engine files stay the same.
   Step kinds:
     deck   - flashcards                                  recall - the words that need review most
     items  - short questions, one at a time              order  - tap in order
     match  - join pairs                                  gap    - one connected paragraph with gaps
     build  - one piece from each column                  tap    - find the line that fits
     intro, scene, expr - the encounter                   still, table - grammar on one screen
     pairs  - two words that sound alike: which one?      echo   - listen, repeat, record, compare
     aloud  - speak first, then see a model               frame  - the learner's own sentences, with help
     write  - a short written note                        task   - a role-play (js/exercises.js)
     interview, interpret - conversation practice         note, cando, list
     overview - the grammar of the conversations in short (content/overviews.js)
   Scoring: 1 point on the first try, half after a hint, 0 when the answer was shown. What was missed
   comes back at the end of the part. */
(function (root) {
  "use strict";
  const { el, clear, append, shuffle, am, button, answerInput } = root.UI;
  const AM = root.AM, Store = root.Store;
  const CHAPTERS = root.CHAPTERS || [];
  // English inside Spanish text is written {like this}; a whole option or answer can be "{…}" too.
  const ETH = /^\{[\s\S]*\}$/;
  const unb = t => String(t).replace(/^\{([\s\S]*)\}$/, "$1");

  // ---------- Saved state ----------
  function saved(lessonId) {
    const d = Store.get(); d.paths = d.paths || {};
    const p = d.paths[lessonId] = d.paths[lessonId] || {};
    p.units = p.units || {}; p.mine = p.mine || {};
    return p;
  }
  function state(lessonId, key) { const p = saved(lessonId); return p.units[key] = p.units[key] || { pos: 0, got: {}, done: 0, best: null, run: null }; }

  // ---------- Text ----------
  // Turns "**bold**", "[changing letters]" and Spanish text with {English} into nodes.
  function mark(text) {
    const out = []; let bold = false, tl = false;
    String(text == null ? "" : text).split(/(\*\*|\{|\}|\[[^\]]*\])/).forEach(t => {
      if (t === "**") { bold = !bold; return; }
      if (t === "{") { tl = true; return; }
      if (t === "}") { tl = false; return; }
      if (!t) return;
      const n = t[0] === "[" && t.length > 1 ? el("span.chg.am", { lang: "en" }, t.slice(1, -1)) : tl ? am(t) : document.createTextNode(t);
      out.push(bold ? el("b", n) : n);
    });
    return out;
  }
  const strip = t => String(t).replace(/\*\*|\[|\]|\{|\}/g, "");
  function auto(text, cls) { return ETH.test(text) ? am(unb(text), cls) : el("span" + (cls ? "." + cls : ""), text); }

  // ---------- Sound buttons ----------
  function soundButtons(text, o) {
    o = o || {};
    const box = el("span.sound"); box.dataset.text = root.Listen ? root.Listen.clean(text) : text;
    const draw = () => {
      clear(box); if (!root.Voice.ready()) return;
      const mk = (label, rate, name) => { const b = button(label, () => { b.classList.add("playing"); root.Voice.say(text, { speaker: o.speaker, rate, onword: o.onword, onend: () => { b.classList.remove("playing"); if (o.onend) o.onend(); } }); }, "small secondary"); b.setAttribute("aria-label", name); return b; };
      append(box, mk(o.label || "▶ Escuchar", 1, "Escuchar"), o.slow === false ? null : mk("Más lento", 0.7, "Escuchar más lento"));
    };
    draw(); watch(draw);
    return box;
  }
  let watching = [];
  function watch(fn) { watching.push(root.Voice.onchange(fn)); }
  function quiet() { watching.forEach(f => f()); watching = []; root.Voice.stop(); cleanups.forEach(f => f()); cleanups = []; }
  let cleanups = [];

  const stage = id => id ? el("div.scene-stage", root.Scenes.get(id)) : null; // a picture from the folder pictures
  // A small face: beside a name, or beside what somebody says.
  const face = id => id && root.Scenes && root.Scenes.has(id) ? el("span.face", { "aria-hidden": "true" }, root.Scenes.get(id)) : null;
  const faceOf = name => root.Panels ? face(root.Panels.faces[name]) : null;

  // ---------- One question: choose or type ----------
  // done(points) with points 1, 0.5 or 0.
  function question(item, done) {
    if (item.tf !== undefined) item = Object.assign({}, item, { options: ["Verdadero", "Falso"], answer: item.tf ? 0 : 1, fixed: true, q: item.q || "¿Verdadero o falso?" });
    const box = el("div.task.q");
    const msg = el("div.q-msg", { "aria-live": "polite" });
    let tries = 0, over = false;
    const heard = !!item.listen && root.Voice.ready() && !root.Voice.failed();
    const lineBox = el("div");
    if (item.listen) {
      const text = am(item.listen, "big"); text.hidden = heard;
      append(lineBox, el("div.q-listen", soundButtons(item.listen, { label: "▶ Escuchar", speaker: item.who }), text,
        heard ? button("Ver las palabras", e => { text.hidden = false; e.currentTarget.remove(); }, "small secondary") : el("span.small.muted", "Léalo. Para oírlo hace falta Microsoft Edge con internet.")));
      if (heard) { const t = setTimeout(() => root.Voice.say(item.listen, { speaker: item.who }), 350); cleanups.push(() => clearTimeout(t)); }
      item.reveal = () => { text.hidden = false; box.querySelectorAll(".q-listen > .btn").forEach(b => b.remove()); };
    }
    let blank = null;
    if (item.line) {
      const p = el("p.am.big", { lang: "en" }); const bits = item.line.split("___");
      append(p, bits[0]); if (bits.length > 1) { blank = el("span.gapbox", " ? "); append(p, blank, bits[1]); }
      lineBox.appendChild(p);
    }
    append(box, stage(item.pic), el("p.prompt", mark(item.q)), item.needsReview ? root.UI.reviewMark(item) : null, lineBox);
    function finish(points, head) {
      over = true; clear(msg); if (item.reveal) item.reveal();
      if (blank) { blank.textContent = item.type === "type" ? item.answer : unb(item.options[item.answer]); blank.classList.add(points ? "right" : "shown"); }
      append(msg, el("div.feedback." + (points ? "ok" : "bad"), el("b", head), el("div.explain", mark(item.why || ""), item.en ? el("div.muted.small", item.en) : null)));
      const go = button("Continuar ▶", () => done(points), "primary go"); msg.appendChild(el("div.task-actions", go)); go.focus();
    }
    const wrong = text => { clear(msg); msg.appendChild(el("div.hint", mark(text))); };
    if (item.type === "type") {
      const ai = answerInput({ mode: "am", placeholder: "Escríbalo en inglés", onEnter: () => check() });
      const check = () => {
        if (over) return; const v = ai.value().trim(); if (!v) { wrong("Escriba primero una respuesta."); return; }
        tries++;
        const r = AM.checkAm(v, item.answer, item.accept);
        if (r.correct) { ai.disable(); b.disabled = true; finish(tries === 1 ? 1 : 0.5, (tries === 1 ? "Correcto" : "Correcto, en el intento " + tries) + (r.note ? ". " + r.note : "")); }
        else if (tries < 3) wrong("**Todavía no.** " + (item.hints[tries - 1] || item.hints[item.hints.length - 1]) + (tries === 1 ? " Le quedan dos intentos." : " Le queda un intento."));
        else { ai.disable(); b.disabled = true; finish(0, "La respuesta es: " + item.answer); }
      };
      const b = button("Comprobar", check, "primary"); append(box, ai.el, el("div.task-actions", b)); setTimeout(() => ai.focus(), 60);
    } else {
      const max = item.options.length > 2 ? 2 : 1;
      const btns = (item.fixed ? x => x : shuffle)(item.options.map((t, i) => ({ t, i }))).map(o => {
        const b = el("button.option" + (ETH.test(o.t) ? ".am" : ""), { type: "button", lang: ETH.test(o.t) ? "en" : "es", onclick: () => {
          if (over) return; tries++;
          if (o.i === item.answer) { b.classList.add("right"); all(true); finish(tries === 1 ? 1 : 0.5, tries === 1 ? "Correcto" : "Correcto, en el segundo intento"); }
          else { b.classList.add("wrong"); b.disabled = true; if (tries < max) wrong(item.listen ? "**Esa no.** Escuche otra vez y elija de nuevo." : "**Esa no.** Tiene un intento más."); else { all(true); finish(0, "Esta vez no"); } }
        } }, unb(o.t)); b.ix = o.i; return b;
      });
      const all = () => btns.forEach(b => { b.disabled = true; if (b.ix === item.answer) b.classList.add("right"); });
      box.appendChild(el("div.options" + (btns.length > 3 || item.grid ? ".grid2" : ""), btns));
    }
    box.appendChild(msg);
    return box;
  }
  // Runs several questions in one place.
  function sequence(c, items, ctx, done) {
    let i = 0; const count = el("div.small.muted"); const hold = el("div"); append(c, count, hold);
    (function show() {
      if (i >= items.length) { done(); return; }
      const item = items[i]; clear(hold); count.textContent = (i + 1) + " de " + items.length;
      hold.appendChild(question(item, pts => { ctx.score(item, pts); root.Voice.stop(); i++; show(); }));
    })();
  }

  // ---------- Words ----------
  function wordOf(L, text) { return L.vocab.find(v => v.am === text) || null; }
  const shortEn = v => (CHAPTERS.filter(p => String(v.id).includes(p.lessonId.replace("lesson", "l") + "-")).map(p => (p.short || {})[v.am]).find(Boolean)) || String(v.en).split(/[;(]|, (?:el|la|los|las) /)[0].trim();
  // A question about one word. form 0: what does it mean; 1: hear it; 2: which word means...
  function wordQuestion(v, pool, form) {
    const others = shuffle(pool.filter(x => x.id !== v.id && shortEn(x) !== shortEn(v)));
    const same = others.filter(x => x.pos === v.pos); const pick = same.concat(others.filter(x => x.pos !== v.pos)).slice(0, 3);
    const base = { id: "word:" + v.id, word: v.am, why: "**{" + v.am + "}** — " + v.en + ".", grid: true, answer: 0 };
    if (form === 2) return Object.assign(base, { q: "¿Cuál significa «" + shortEn(v) + "»?", options: [v.am].concat(pick.map(x => x.am)).map(x => "{" + x + "}") });
    const o = { options: [shortEn(v)].concat(pick.map(shortEn)) };
    if (form === 1) return Object.assign(base, o, { q: "¿Qué oyó?", listen: v.am });
    return Object.assign(base, o, { q: "¿Qué significa?", line: v.am });
  }

  // ---------- Steps ----------
  const K = {};

  K.recall = (c, step, ctx) => {
    const L = ctx.L, now = Date.now(), all = decksOf(ctx.ch).flatMap(u => u.steps[0].words).map(x => wordOf(L, x)).filter(Boolean);
    const list = shuffle(all).map(v => ({ v, b: Store.leitner(v.id) })).sort((x, y) => (x.b.due > now) - (y.b.due > now) || y.b.missed - x.b.missed || x.b.box - y.b.box).slice(0, step.count || 10).map(x => x.v);
    c.appendChild(el("p.muted", "De todas las tarjetas, las que más le conviene repasar."));
    sequence(c, shuffle(list).map((v, i) => wordQuestion(v, L.vocab, i % 3)), ctx, ctx.done);
  };

  K.items = (c, step, ctx) => { append(c, step.prompt ? el("p", mark(step.prompt)) : null, showAbove(step)); const q = el("div"); c.appendChild(q); sequence(q, step.items, ctx, ctx.done); };

  K.order = (c, step, ctx) => {
    let at = 0, slips = 0; const list = el("ol.ordered"); const msg = el("div.q-msg", { "aria-live": "polite" });
    const firstTry = {};
    const btns = shuffle(step.items).map(t => el("button.option.am", { type: "button", onclick: e => {
      const b = e.currentTarget, want = step.items[at];
      if (t !== want) { slips++; firstTry[want] = false; b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 500); clear(msg); msg.appendChild(el("div.hint", at === 0 && step.hint ? step.hint : "Hay otra cosa que va antes.")); return; }
      at++; b.disabled = true; b.classList.add("right"); list.appendChild(el("li.am", t)); clear(msg);
      if (at === step.items.length) {
        append(msg, el("div.feedback.ok", el("b", slips ? "En orden" : "Correcto, sin errores"), el("div.explain", mark(step.why || ""))));
        step.items.forEach(x => { if (step.words) ctx.rate(x, firstTry[x] !== false); });
        ctx.score({ id: step.id }, slips === 0 ? 1 : slips < 3 ? 0.5 : 0); ctx.next("Continuar ▶");
      }
    } }, t));
    append(c, el("p", step.prompt), el("div.options.grid2", btns), list, msg);
  };

  K.match = (c, step, ctx) => {
    let left = null, n = 0; const slipped = {}; const msg = el("p.small.muted", { "aria-live": "polite" }, step.prompt || "Toque una palabra y luego su significado.");
    const right = {}; (step.pairs || step.words.map(t => [t, step.short[t]])).forEach(p => { right[p[0]] = p[1]; }); const keys = Object.keys(right), part = !!step.pairs;
    const A = shuffle(keys).map(t => ({ t })), B = shuffle(keys).map(t => ({ t }));
    A.forEach(o => { o.b = el("button.option.am", { type: "button", onclick: () => { left = o; A.forEach(x => x.b.classList.remove("selected")); o.b.classList.add("selected"); if (root.Voice.ready()) root.Voice.say(o.t, {}); } }, o.t); });
    B.forEach(o => { o.b = el("button.option" + (ETH.test(right[o.t]) ? ".am" : ""), { type: "button", lang: ETH.test(right[o.t]) ? "en" : "es", onclick: () => {
      if (!left) { msg.textContent = part ? "Toque primero una de la izquierda." : "Toque primero una palabra en inglés."; return; }
      if (left.t === o.t) { [left, o].forEach(x => { x.b.disabled = true; x.b.classList.remove("selected"); x.b.classList.add("right"); }); left = null; n++; msg.textContent = n + " de " + keys.length;
        if (n === keys.length) { keys.forEach(t => ctx.score({ id: "match:" + t, word: part ? null : t }, slipped[t] ? 0.5 : 1)); if (step.why) c.appendChild(el("div.feedback.ok", el("b", "Todo unido. "), mark(step.why))); ctx.next("Continuar ▶"); } }
      else { slipped[left.t] = true; o.b.classList.add("wrong"); setTimeout(() => o.b.classList.remove("wrong"), 500); msg.textContent = part ? "Esas dos no van juntas. Pruebe con otra." : "Esa no. Pruebe con otro significado."; }
    } }, unb(right[o.t])); });
    append(c, el("div.match-grid" + (part ? ".pairs" : ""), el("div.col", A.map(o => o.b)), el("div.col", B.map(o => o.b))), msg);
  };

  K.gap = (c, step, ctx) => {
    append(c, showAbove(step));
    const gaps = step.answer.map((a, i) => el("span.gapbox", step.cue[i]));
    const bits = step.text.split("___"); const p = el("p.am.para", { lang: "en" });
    bits.forEach((b, i) => { append(p, b); if (i < gaps.length) p.appendChild(gaps[i]); });
    const msg = el("div.q-msg", { "aria-live": "polite" }); let at = 0, tries = 0;
    const focus = () => gaps.forEach((g, i) => g.classList.toggle("now", i === at));
    const fill = (pts) => {
      const i = at, a = step.answer[i]; gaps[i].textContent = a; gaps[i].classList.add(pts ? "right" : "shown");
      clear(msg); msg.appendChild(el("div.hint" + (pts ? ".good" : ""), mark((pts ? "**Correcto.** " : "**Es: {" + a + "}.** ") + step.why[i])));
      const distract = shuffle(step.answer.concat(step.extra || []).filter(x => x !== a)).filter((x, k, arr) => arr.indexOf(x) === k).slice(0, 2);
      const sentences = step.text.split(root.AudioKey.SENTENCE); let seen = 0, line = "";
      sentences.forEach(s => { const k = s.split("___").length - 1; if (i >= seen && i < seen + k) line = s; seen += k; });
      ctx.score({ id: step.id + "-" + i, q: "¿Cuál va aquí? (" + (step.hint ? step.hint[i] : step.cue[i]) + ")", line, options: [a].concat(distract), answer: 0, why: step.why[i], word: step.words ? a : null }, pts);
      at++; tries = 0; focus();
      if (at === gaps.length) { bank.remove(); append(c, el("div.task-actions", soundButtons(step.text.split("___").reduce((s, b, k) => s + b + (step.answer[k] || ""), ""), { speaker: step.speaker })), el("p.en-line", step.en)); ctx.next("Continuar ▶"); }
    };
    const bank = el("div.bank", shuffle(step.answer.concat(step.extra || [])).map(w => el("button.chip.am", { type: "button", onclick: e => {
      const b = e.currentTarget;
      if (w === step.answer[at]) { const pts = tries === 0 ? 1 : 0.5; b.remove(); fill(pts); return; }
      tries++;
      if (tries < 2) { clear(msg); msg.appendChild(el("div.hint", mark("**Aquí no.** " + ((step.extra || []).includes(w) && step.extraWhy ? step.extraWhy : step.hint ? step.hint[at] : "Mire la pista del hueco: " + step.cue[at] + ".") + " Un intento más."))); }
      else { const right = [...bank.children].find(x => x.textContent === step.answer[at]); if (right) right.remove(); fill(0); }
    } }, w)));
    focus(); append(c, el("p", step.prompt), p, bank, msg);
  };

  K.tap = (c, step, ctx) => {
    const ep = ctx.L.sections.story.episode; let at = 0, tries = 0;
    const q = el("p.prompt"), msg = el("div.q-msg", { "aria-live": "polite" });
    const rows = step.lines.map(n => el("button.tapline", { type: "button", onclick: e => {
      const a = step.asks[at]; if (!a || rows.some(r => r.disabled)) return; const b = e.currentTarget;
      if (n === a.line) { b.classList.add("right"); show(tries === 0 ? 1 : 0.5); }
      else { tries++; b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 700); if (tries >= 2) { rows[step.lines.indexOf(a.line)].classList.add("right"); show(0); } else { clear(msg); msg.appendChild(el("div.hint", "Esa línea no. Fíjese en quién habla y pruebe otra vez.")); } }
    } }, el("b.speaker", ep.lines[n].speaker + ":"), " ", am(ep.lines[n].am)));
    const show = pts => {
      const a = step.asks[at]; rows.forEach(r => { r.disabled = true; }); ctx.score({ id: step.id + "-" + at }, pts); clear(msg);
      const go = button("Continuar ▶", () => { at++; tries = 0; if (at === step.asks.length) ctx.done(); else ask(); }, "primary go");
      append(msg, el("div.feedback." + (pts ? "ok" : "bad"), el("b", pts ? "Esa es la línea" : "Es la línea verde"), el("div.explain", mark(a.why))), el("div.task-actions", go)); go.focus();
    };
    const ask = () => { clear(msg); clear(q); append(q, (at + 1) + ". " + step.asks[at].q); rows.forEach(r => { r.disabled = false; r.classList.remove("right"); }); };
    append(c, el("p.muted", step.prompt), q, el("div.taplines", rows), msg); ask();
  };

  K.still = (c, step, ctx) => {
    append(c, el("div.task.still", el("p.fn", mark(step.fn)), step.teacher ? root.UI.reviewMark({ needsReview: true }) : null, step.from ? el("div", el("p.small.muted", step.fromLabel || "De la conversación"), el("p.am.big", { lang: "en" }, mark(step.from.am)), el("div.en-line", step.from.en)) : null,
      el("div.forms", step.rows.map(r => el("div.form", el("span.who", r[0]), el("span.am.big", { lang: "en" }, mark(r[1])), soundButtons(strip(r[1]), { slow: false, label: "▶" })))),
      step.warn ? el("div.watch", el("b", "¡Ojo! "), mark(step.warn)) : null));
    ctx.next("Continuar ▶");
  };

  K.scene = (c, step, ctx) => {
    const ep = ctx.L.sections.story.episode, pic = el("div.scene-stage"), talk = el("div.bubbles"), ctl = el("div.task-actions"); let i = step.from - 1, shown = null, running = false, paused = false, asked = false;
    append(c, el("p.muted", step.before), el("p.prompt", el("b", "Busque esto: "), step.ask), el("div.task.scene", pic, talk, ctl), el("p.small.muted", (Object.keys(ep.glossary || {}).length ? "Toque una palabra para ver qué significa. " : "") + "Toque «Español» debajo de una línea solo si lo necesita. Toque una línea anterior para volver a ver su dibujo."));
    const setPic = n => { const id = (step.pics || {})[n]; if (id && id !== shown) { shown = id; clear(pic); pic.appendChild(root.Scenes.get(id)); } }; // one picture for every line
    setPic(step.from);
    const add = () => {
      i++; setPic(i); const l = ep.lines[i]; const en = el("div.en-line", { hidden: true }, l.en);
      const line = el("div.bubble" + (l.speaker ? ((ep.left || []).includes(l.speaker) ? ".left" : ".right") : ".narr"), l.speaker ? el("div.who", face((step.faces || {})[i]), l.speaker) : null, el("div.am", { lang: "en" }, ctx.wordSpans(l.am)), en,
        el("div.mini", soundButtons(l.am, { speaker: l.speaker, slow: false, label: "▶" }), button("Español", e => { en.hidden = !en.hidden; e.currentTarget.setAttribute("aria-pressed", String(!en.hidden)); }, "small secondary")));
      const n = i; line.addEventListener("click", () => setPic(n)); // an earlier line shows its picture again
      talk.appendChild(line); talk.scrollTop = talk.scrollHeight; return line;
    };
    const atEnd = () => i >= step.to;
    const needPause = () => step.pause && !paused && i + 1 === step.pause.at;
    const pauseBox = after => { running = false; clear(ctl); const P = step.pause; append(ctl, el("div.pausebox", el("p.prompt", P.q), P.options.map(o => button(o, () => { paused = true; after(); }, "secondary")))); };
    const controls = () => {
      clear(ctl); if (atEnd()) { append(ctl, el("span.ok", "Fin de la escena."), root.Voice.ready() ? button("Escuchar otra vez", () => { clear(talk); i = step.from - 1; playAll(); }, "small secondary") : null); if (!asked) { asked = true; if (step.check) checkItem(c, step.check, ctx, ctx.done); else ctx.next("Continuar ▶"); } return; }
      append(ctl, button("Línea siguiente", () => { running = false; root.Voice.stop(); if (needPause()) return pauseBox(() => { add(); controls(); }); add(); controls(); }, "primary"), root.Voice.ready() ? button(running ? "Pausa" : "Escuchar la escena", () => { if (running) { running = false; root.Voice.stop(); controls(); } else playAll(); }, "secondary") : null);
    };
    function playAll() {
      if (atEnd()) { running = false; controls(); return; }
      if (needPause()) { pauseBox(playAll); return; }
      running = true; const line = add(); controls(); line.classList.add("speaking"); const l = ep.lines[i];
      root.Voice.say(l.am, { speaker: l.speaker, onend: ok => { line.classList.remove("speaking"); if (!running) return; if (!ok) { running = false; controls(); return; } setTimeout(() => { if (running) playAll(); }, 350); } });
    }
    cleanups.push(() => { running = false; }); watch(() => { if (!running && !ctl.querySelector(".pausebox")) controls(); });
    add(); controls();
  };

  K.build = (c, step, ctx) => {
    let at = 0, tries = 0; const q = el("p.prompt"), out = el("p.am.big.built", { lang: "en" }), msg = el("div.q-msg", { "aria-live": "polite" }); let pick = [];
    const cols = step.cols.map((col, k) => el("div.col", el("div.small.muted", step.names[k]), col.map((t, n) => { const b = el("button.option.am", { type: "button", onclick: () => { if (checkB.disabled) return; pick[k] = n; cols[k].querySelectorAll(".option").forEach(x => x.classList.remove("selected", "wrong")); b.classList.add("selected"); line(); } }, t); return b; })));
    const line = () => { out.textContent = step.cols.map((col, k) => pick[k] == null ? "…" : col[pick[k]]).join(" ") + (step.end != null ? step.end : "."); };
    const checkB = button("Comprobar", () => {
      const a = step.asks[at].a; if (a.some((_, k) => pick[k] == null)) { clear(msg); msg.appendChild(el("div.hint", "Elija primero una de cada columna.")); return; }
      tries++; const bad = a.map((n, k) => n === pick[k] ? -1 : k).filter(k => k >= 0);
      if (!bad.length) return end(tries === 1 ? 1 : 0.5);
      bad.forEach(k => cols[k].querySelectorAll(".option")[pick[k]].classList.add("wrong"));
      if (tries < 3) { clear(msg); msg.appendChild(el("div.hint", mark("**Casi.** Revise: " + bad.map(k => step.names[k]).join(" y ") + "."))); } else { pick = a.slice(); line(); end(0); }
    }, "primary");
    const end = pts => {
      const a = step.asks[at]; checkB.disabled = true; ctx.score({ id: step.id + "-" + at, word: a.word }, pts); clear(msg);
      const go = button("Continuar ▶", () => { at++; if (at === step.asks.length) ctx.done(); else ask(); }, "primary go");
      append(msg, el("div.feedback." + (pts ? "ok" : "bad"), el("b", pts ? "Correcto" : "Se dice así"), el("div.explain", am(out.textContent), " ", step.why)), el("div.task-actions", soundButtons(out.textContent), go)); go.focus();
    };
    const ask = () => { tries = 0; pick = []; checkB.disabled = false; clear(msg); clear(q); append(q, (at + 1) + " de " + step.asks.length + ". " + step.asks[at].q); cols.forEach(x => x.querySelectorAll(".option").forEach(b => b.classList.remove("selected", "wrong"))); line(); };
    append(c, el("p.muted", step.prompt), q, el("div.buildcols", cols), out, el("div.task-actions", checkB), msg); ask();
  };

  // Record, hear both, keep the best one.
  function recorder(id, text, info) {
    const box = el("div.recorder"); const R = root.Rec; const note = el("span.small.muted", { "aria-live": "polite" });
    if (!R.supported()) { box.appendChild(el("p.small.muted", "Este navegador no permite grabar. Dígalo en voz alta.")); return box; }
    let live = null, blob = null, url = null, kept = null; const audio = el("audio"); const ctl = el("div.task-actions");
    const playBlob = b => { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); audio.src = url; return audio.play(); };
    const draw = () => {
      clear(ctl);
      if (live) { append(ctl, button("■ Parar", () => { const l = live; live = null; l.stop().then(b => { blob = b; note.textContent = "Compare las dos. Guárdela o pruebe otra vez."; draw(); }); }, "primary rec-on")); return; }
      append(ctl, button(blob ? "● Grabar otra vez" : "● Grabar mi voz", () => { root.Voice.stop(); note.textContent = "Esperando el micrófono…"; R.start().then(l => { live = l; note.textContent = "Grabando. Hable ahora."; draw(); }, () => { note.textContent = "No hay micrófono o no se dio permiso. Puede decirlo en voz alta y seguir."; }); }, "secondary"),
        blob ? button("▶ La mía", () => playBlob(blob), "secondary") : null,
        blob && root.Voice.ready() ? button("▶ El modelo y luego la mía", () => root.Voice.say(text, { onend: ok => { if (ok) playBlob(blob); } }), "secondary") : null,
        blob && blob !== kept ? button("Guardar esta", () => R.save(id, blob, Object.assign({ text }, info)).then(() => { kept = blob; note.textContent = "Guardada en esta computadora."; draw(); }, () => { note.textContent = "No se pudo guardar en este navegador."; }), "secondary") : null);
    };
    cleanups.push(() => { if (live) live.stop(); audio.pause(); if (url) URL.revokeObjectURL(url); });
    draw(); append(box, ctl, note); return box;
  }

  K.aloud = (c, step, ctx) => {
    let i = 0; const hold = el("div"); append(c, el("p", step.prompt), showAbove(step), hold);
    (function show() {
      if (i >= step.items.length) { ctx.done(); return; }
      const it = step.items[i]; clear(hold); const ans = el("div", { hidden: true }); const voice = root.Voice.ready();
      const look = button("Ya lo dije. Mostrar", () => { ans.hidden = false; look.remove(); if (root.Voice.ready()) root.Voice.say(it.model, {}); ans.querySelector(".go").focus(); }, "primary");
      const rate = ok => { ctx.score({ id: step.id + "-" + i, self: true }, ok ? 1 : 0); i++; show(); };
      append(ans, el("p.am.big", { lang: "en" }, it.model), el("div.en-line", it.modelEn), el("div.task-actions", button("Lo dije bien", () => rate(true), "primary go"), button("Todavía no", () => rate(false), "secondary")));
      append(hold, el("div.task", el("div.small.muted", (i + 1) + " de " + step.items.length), stage(it.pic), it.q ? el("p.prompt", mark(it.q)) : null,
        it.am ? el("div", it.who ? el("div.who", faceOf(it.who), it.who) : null, el("p.am.big", { lang: "en" }, it.am), el("div.en-line", it.en), el("div.task-actions", soundButtons(it.am, { slow: false, speaker: it.who }))) : null, look, ans));
      if (voice && it.am) root.Voice.say(it.am, { speaker: it.who }); look.focus({ preventScroll: true });
    })();
  };

  K.frame = (c, step, ctx) => {
    const P = saved(ctx.L.id); const vals = step.lines.map(l => l.parts.map(() => null)); const out = []; const after = el("div");
    append(c, el("p", step.prompt), el("div.modelbox", el("div.small.muted", "Modelo"), el("p.am", { lang: "en" }, mark(step.model.am)), el("div.en-line", step.model.en)));
    const say = li => step.lines[li].parts.map((p, k) => typeof p === "string" ? p : vals[li][k]).join("");
    const ready = () => step.lines.every((l, li) => vals[li] === "skip" || l.parts.every((p, k) => typeof p === "string" || vals[li][k]));
    step.lines.forEach((l, li) => {
      const row = el("p.am.big.frame-line", { lang: "en" }), tools = el("div.frame-tools");
      const draw = () => { clear(row); if (vals[li] === "skip") { row.appendChild(el("span.small.muted", "Sin esta línea.")); return; } l.parts.forEach((p, k) => append(row, typeof p === "string" ? p : el("span.gapbox" + (vals[li][k] ? ".mine" : ""), vals[li][k] || p.hint))); };
      l.parts.forEach((p, k) => {
        if (typeof p === "string") return;
        const set = v => { if (vals[li] === "skip") vals[li] = l.parts.map(() => null); vals[li][k] = v; draw(); update(); };
        append(tools, p.chips.map(([a, e]) => el("button.chip", { type: "button", onclick: () => set(a) }, am(a), el("span.small.muted", " " + e))));
        if (l.drop) tools.appendChild(el("button.chip", { type: "button", onclick: () => { vals[li] = "skip"; draw(); update(); } }, "no es mi caso"));
        if (p.own) { const ai = answerInput({ mode: "am", placeholder: "o escriba la suya", onEnter: () => { const v = ai.value().trim().replace(/[.\s]+$/, ""); if (v) set(v); } }); const holder = el("details.own", el("summary", "Escribir la mía"), ai.el, button("Usarla", () => { const v = ai.value().trim().replace(/[.\s]+$/, ""); if (v) set(v); }, "small secondary")); tools.appendChild(holder); }
      });
      draw(); append(c, el("div.task.frame", row, el("div.en-line", l.en), tools));
    });
    function update() {
      if (!ready()) return; const text = step.lines.map((_, li) => vals[li] === "skip" ? "" : say(li)).filter(Boolean).join(" "); clear(after);
      if (!text) { ctx.next("Continuar ▶"); return; }
      P.mine[step.id] = { text, at: Date.now(), title: step.title }; Store.save();
      append(after, el("div.modelbox.yours", el("div.small.muted", "La suya, guardada"), el("p.am.big", { lang: "en" }, text), el("div.task-actions", soundButtons(text)), el("p.small", "Léala una vez en voz alta. ¿Dice lo que usted quería?"), step.record ? recorder(step.id, text, { lesson: ctx.L.id, title: step.title }) : null)); ctx.next("Continuar ▶");
    }
    c.appendChild(after);
  };

  // ---------- Steps added for the four sections ----------
  function tableEl(t) {
    return el("div.table-wrap", el("table.forms-table", t.heads ? el("thead", el("tr", t.heads.map(h => el("th", mark(h))))) : null,
      el("tbody", t.rows.map(r => el("tr", r.map((x, i) => el("td" + (i === 0 ? ".key" : ""), mark(x))))))));
  }
  function gridEl(g) {
    return el("div.weekwrap", el("table.week", el("thead", el("tr", el("th"), g.days.map(d => el("th", d)))), el("tbody", g.rows.map(r => el("tr", el("td", mark(r[0])), r[1].split("").map(x => el("td", x === "1" ? r[2] : "")))))), g.key ? el("div.small.muted", g.key) : null);
  }
  function passageEl(p) {
    const voice = root.Voice.ready() && !root.Voice.failed(), text = el("div", { hidden: voice }, el("p.am.big", { lang: "en" }, p.am));
    return el("div.task", el("div.task-actions", soundButtons(p.am, { speaker: p.speaker, label: "▶ Escuchar" }), voice ? button("Ver las palabras", e => { text.hidden = false; e.currentTarget.remove(); }, "small secondary") : el("span.small.muted", "Léalo. Para oírlo hace falta Microsoft Edge con internet.")), text);
  }
  // A chart, table or recording that stays above the questions.
  function showAbove(step) {
    const s = step.show; if (!s) return null;
    return s.grid ? gridEl(s.grid) : s.table ? el("div", tableEl(s.table), s.note ? el("p.small.muted", s.note) : null) : s.passage ? passageEl(s.passage) : null;
  }
  function checkItem(c, item, ctx, then) { const box = el("div"); c.appendChild(box); box.appendChild(question(item, pts => { ctx.score(item, pts); root.Voice.stop(); then(); })); }

  K.deck = (c, step, ctx) => root.Flashcards.run(c, step.words.map(t => wordOf(ctx.L, t)).filter(Boolean), { onDone: ctx.done, tag: v => wordTag(ctx.L, v.am) });

  K.intro = (c, step, ctx) => {
    append(c, step.setting ? el("div.setting", mark(step.setting)) : null, el("p.big", mark(step.line)),
      el("div.task", el("h3", "Quiénes hablan"), el("ul.cast", step.cast.map((x, n) => el("li", ((step.faces || [])[n] || []).map(face), el("b", x[0]), " ", mark(x[1]))))), step.tip ? el("p.muted", mark(step.tip)) : null);
    ctx.next("Empezar ▶");
  };

  K.expr = (c, step, ctx) => {
    const groups = {}; ctx.L.sections.story.expressions.forEach(x => { (groups[x.group] = groups[x.group] || []).push(x); });
    append(c, step.intro ? el("p.muted", step.intro) : null, el("div.exprs", Object.keys(groups).map(g => el("div.task", el("h3", g), groups[g].map(x => el("div.expr", am(x.am), el("div.en-line", x.en)))))));
    ctx.next("Continuar ▶");
  };

  K.table = (c, step, ctx) => {
    append(c, el("div.task", step.fn ? el("p.fn", mark(step.fn)) : null, step.teacher ? root.UI.reviewMark({ needsReview: true }) : null, (step.tables || [step.table]).map(t => el("div", t.title ? el("h3", mark(t.title)) : null, tableEl(t))),
      step.examples ? el("div", el("h3", "Ejemplos"), step.examples.map(x => el("div.expr", el("div.am", { lang: "en" }, mark(x.am)), el("div.en-line", x.en)))) : null,
      step.warn ? el("div.watch", el("b", "¡Ojo! "), mark(step.warn)) : null));
    ctx.next("Continuar ▶");
  };
  // Longer writing or speaking: model or plan first, then the learner's own text.
  K.write = (c, step, ctx) => {
    const P = saved(ctx.L.id), old = P.mine[step.id]; const ai = answerInput({ mode: "am", multiline: true, rows: step.rows || 5, placeholder: "Escriba aquí en inglés…" }), after = el("div"), msg = el("span.small.muted", { "aria-live": "polite" });
    if (old) ai.input.value = old.text;
    const modelBox = el("div.modelbox", el("div.small.muted", "Modelo"), el("p.am", { lang: "en", style: { whiteSpace: "pre-line" } }, mark(step.model.am)), el("div.en-line", step.model.en));
    const save = () => {
      const t = ai.value().trim(); if (!t) { msg.textContent = "Escriba algo primero."; return; } msg.textContent = "Guardado en esta computadora.";
      P.mine[step.id] = { text: t, at: Date.now(), title: step.title }; Store.save(); clear(after); const heard = root.Listen ? root.Listen.clean(t) : t;
      append(after, el("div.task", el("h3", "Revise su texto"), el("ul.checklist", step.checklist.map(x => el("li", el("label", el("input", { type: "checkbox" }), " ", x)))),
        step.modelAfter ? el("details.more", el("summary", "Comparar con un modelo"), modelBox) : null, heard ? el("div", el("p", "Escúchelo y luego léalo en voz alta."), el("div.task-actions", soundButtons(heard)), recorder(step.id, heard, { lesson: ctx.L.id, title: step.title })) : el("p.small.muted", "Escríbalo en inglés para oírlo.")));
      ctx.next("Continuar ▶");
    };
    const links = step.links ? el("div", el("div.small.muted", "Palabras útiles. Toque para añadir."), el("div.bank", step.links.map(x => el("button.chip", { type: "button", onclick: () => { ai.focus(); root.UI.insertAtCursor(ai.input, x[0] + " "); } }, am(x[0]), el("span.small.muted", " " + x[1]))))) : null;
    append(c, el("p", mark(step.prompt)), step.plan ? el("div.task", el("h3", "Plan"), el("ol.plan", step.plan.map(x => el("li", mark(x))))) : null, step.modelAfter ? null : modelBox, links, ai.el, el("div.task-actions", button("Guardar y revisar", save, "primary"), msg), after);
   
  };

  K.note = (c, step, ctx) => {
    const cu = ctx.L.sections.culture; append(c, el("div.task", step.paras.map(p => el("div", p.am ? el("p.am", { lang: "en" }, mark(p.am)) : null, el("p", mark(p.en))))));
    const hold = el("div"); c.appendChild(hold); sequence(hold, step.items, ctx, () => {
      clear(hold); if (step.read) hold.appendChild(el("details.more", el("summary", "Optional reading: " + cu.reading.title.en), [cu.reading, cu.profile].map(r => el("div.parallel", r.paragraphs.map(p => el("div.line", el("p.am", { lang: "en" }, p.am), el("div.en-line", mark(p.en)))))), el("p.small.muted", "Sources: " + cu.sources.filter(s => /https?:/.test(s)).map(s => s.replace(/https?:\S+/, "").replace(/[:\s]+$/, "")).join("; "))));
      ctx.next("Continuar ▶");
    });
  };

  // Any exercise from js/exercises.js, such as a role-play.
  K.task = (c, step, ctx) => {
    const r = root.Exercises.render(step.item, { lesson: ctx.L, showSource: false }), msg = el("span.small.bad");
    let checked = r.mode !== "check";
    const go = button(checked ? "Continuar ▶" : "Comprobar", () => {
      if (checked && r.mode === "check") { ctx.done(); return; }
      const res = r.check(); if (res.pending) { msg.textContent = res.msg || ""; return; }
      if (r.mode !== "check") { ctx.done(); return; }
      checked = true; msg.textContent = ""; if (res.el) r.el.appendChild(res.el); ctx.score({ id: step.item.id }, res.correct ? 1 : 0); go.textContent = "Continuar ▶"; go.classList.add("go");
    }, "primary check");
    append(c, r.el, el("div.task-actions", go, msg));
  };

  // ---------- New or review ----------
  // A word is new in the first lesson that teaches it. After that it is review.
  const metIn = (L, text) => { const k = AM.normalizeAm(text), x = (root.LESSONS || []).filter(y => y.number < L.number).sort((p, q) => p.number - q.number).find(y => y.vocab.some(v => AM.normalizeAm(v.am) === k)); return x ? x.number : null; };
  const NEW = () => el("span.tag.new.nosay", "Nuevo"), REVIEW = () => el("span.tag.nosay", "Repaso");
  const wordTag = (L, text) => { const n = metIn(L, text); return n ? el("span.tag.nosay", "Repaso" + " · " + "Lección " + n) : NEW(); };

  // ---------- Grammar in short (content/overviews.js) ----------
  const ruleOf = (ch, id) => (ch.ruleOf ? ch.ruleOf(id) : null);
  const example = x => el("div.expr" + (x.who ? ".talkline" : ""), el("div", x.who ? el("b.speaker", x.who + ": ") : null, el("span.am", { lang: "en" }, x.am)), el("div.en-line", x.en));
  const toLesson = r => el("a", { href: "#/chapter/" + r.lessonId + "/overview" }, "Lección " + r.lesson);
  // Leave out an example that would give away an answer on this screen.
  const bare = t => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\([^)]*\)/g, " ").replace(/_{3,}/g, "___").replace(/[^a-z0-9_']+/g, " ").trim();
  const givesAway = (step, am) => { const x = " " + bare(am) + " "; let hit = false;
    (function walk(o, key) { if (hit || !o) return;
      if (typeof o === "string") { const q = bare(o); if (q.includes("___") ? q.replace(/[_ ]/g, "").length > 3 && new RegExp(" " + q.split("___").map(z => z.trim()).join(" ?[a-z']+ ?").trim() + " ").test(x) : /answer|model|options|accept|pairs|say|text/i.test(key) && q.includes(" ") && (x.includes(" " + q + " ") || (" " + q + " ").includes(x))) hit = true; }
      else if (typeof o === "object") Object.keys(o).forEach(k => walk(o[k], isNaN(k) ? key + "." + k : key)); })(step, "");
    return hit; };
  const tells = (step, h) => (h.match(/\{[^}]*\}/g) || []).some(b => !b.includes("…") && b.split(" ").length > 3 && givesAway(step, b));
  const ruleBody = (r, step) => el("div", el("p.nosay", el("b", "Cuándo: "), mark(r.when)), el("ul.how.nosay", r.how.filter(h => !step || !tells(step, h)).map(h => el("li", mark(h)))), r.ex.filter(x => !step || !givesAway(step, x.am)).map(example), r.watch ? el("div.watch.nosay", el("b", "¡Ojo! "), mark(r.watch)) : null);
  // The points this one is built on: from earlier lessons, or from this one.
  const buildsOn = (ch, r) => { const list = r.builds.map(id => ruleOf(ch, id)).filter(Boolean); return list.length ? el("p.small.nosay", REVIEW(), " Se apoya en ", list.map((b, i) => [i ? " y en " : "", el("b", mark(b.title)), " (", b.lesson === r.lesson ? "Gramática " + b.n : toLesson(b), ")"]), ".") : null; };
  const ruleHead = r => [el("h3.nosay", NEW(), " " + "Gramática " + r.n + ": ", mark(r.title)), el("p.nosay", mark(r.short))];
  const ruleCard = (ch, r, more) => el("div.task.rule", ruleHead(r), ruleBody(r), buildsOn(ch, r), more || null);
  const reviewCard = (ch, list) => list.length ? el("div.task.known", el("h3.nosay", REVIEW(), " Esto ya lo conoce"), list.map(x => { const r = ruleOf(ch, x.id); return el("div.known-row", el("p.nosay", el("b", mark(r.title)), el("span.small.muted", " · ", toLesson(r)), el("br"), mark(r.short)), (x.ex && x.ex.length ? x.ex : r.ex.slice(0, 1)).map(example)); })) : null;
  K.overview = (c, step, ctx) => {
    const absent = ctx.ch.rules.filter(r => !step.uses.some(u => u.id === r.id));
    append(c, step.uses.map(u => el("div.task.rule", ruleHead(ruleOf(ctx.ch, u.id)), u.ex.map(example))), reviewCard(ctx.ch, step.back),
      absent.length ? el("p.small.muted.nosay", "También es nuevo en esta lección, pero no sale en estas conversaciones: ", absent.map((r, i) => [i ? "; " : "", mark(r.title)]), ".") : null);
    ctx.next("Continuar ▶");
  };

  K.cando = (c, step, ctx) => {
    append(c, el("p.muted", "Sea sincero. Esto es solo para usted."), ctx.L.goals.map((g, i) => el("div.task", el("p.big", g.en), am(g.am), root.Exercises.selfRate(ctx.L.id + "-goal-" + i)))); ctx.next("Continuar ▶");
  };
  K.list = (c, step, ctx) => {
    decksOf(ctx.ch).forEach(u => append(c, el("h3", u.title), el("div.wordrows", u.steps[0].words.map(t => { const v = wordOf(ctx.L, t); return el("div.wordrow", el("span", am(v.am), root.UI.said(v)), el("span", v.en, " ", wordTag(ctx.L, v.am))); })))); ctx.next("Terminar ▶");
  };

  // Two words that sound alike. One of them is played, at random; which one was it?
  // pairs: [word, word, meaning, meaning]
  K.pairs = (c, step, ctx) => {
    append(c, step.prompt ? el("p", mark(step.prompt)) : null); const hold = el("div"); c.appendChild(hold);
    if (!root.Voice.ready() || root.Voice.failed()) {
      append(hold, el("p.muted", "Este ejercicio es solo de oído. Sin voz, lea las parejas y siga."), el("div.wordrows", step.pairs.map(p => el("div.wordrow", am(p[0]), am(p[1]))))); ctx.next("Continuar ▶"); return;
    }
    const list = shuffle(step.pairs); let i = 0;
    (function show() {
      if (i >= list.length) { ctx.done(); return; }
      const p = list[i], right = Math.random() < 0.5 ? 0 : 1, msg = el("div.q-msg", { "aria-live": "polite" }); let over = false; clear(hold);
      const btns = [0, 1].map(n => el("button.option.am.nosay", { type: "button", onclick: () => {
        if (over) return; over = true; const ok = n === right; btns.forEach(b => { b.disabled = true; }); btns[right].classList.add("right"); if (!ok) btns[n].classList.add("wrong");
        ctx.score({ id: step.id + "-" + p[0], self: true }, ok ? 1 : 0);
        const go = button("Continuar ▶", () => { root.Voice.stop(); i++; show(); }, "primary go");
        append(msg, el("div.feedback." + (ok ? "ok" : "bad"), el("b", ok ? "Correcto" : "Era la otra"), el("div.explain", "Compare las dos:"), [0, 1].map(k => el("div.task-actions", soundButtons(p[k], { slow: false, label: "▶ " + p[k] }), el("span.muted", p[k + 2] || "")))), el("div.task-actions", go)); go.focus();
      } }, p[n]));
      append(hold, el("div.task.q", el("div.small.muted", (i + 1) + " de " + list.length), el("div.q-listen", soundButtons(p[right], { label: "▶ Escuchar" })), el("p.prompt", "¿Qué oyó?"), el("div.options.grid2", btns), msg));
      const t = setTimeout(() => root.Voice.say(p[right], {}), 350); cleanups.push(() => clearTimeout(t));
    })();
  };

  // Listen, repeat, record and compare, one line at a time.
  K.echo = (c, step, ctx) => {
    append(c, el("p", mark(step.prompt))); const hold = el("div"); c.appendChild(hold); let i = 0;
    (function show() {
      if (i >= step.items.length) { ctx.done(); return; }
      const it = step.items[i]; clear(hold);
      const go = button("Siguiente ▶", () => { root.Voice.stop(); i++; show(); }, "primary go");
      append(hold, el("div.task", el("div.small.muted", (i + 1) + " de " + step.items.length), el("p.am.big", { lang: "en" }, mark(it.am)), el("div.en-line", it.en), el("div.task-actions", soundButtons(strip(it.am))), it.tip ? el("p", mark(it.tip)) : null, recorder(step.id + "-" + i, strip(it.am), { lesson: ctx.L.id, title: step.title }), el("div.task-actions", go)));
      if (root.Voice.ready() && !root.Voice.failed()) { const t = setTimeout(() => root.Voice.say(strip(it.am), {}), 300); cleanups.push(() => clearTimeout(t)); }
    })();
  };

  // ---------- Conversation practice ----------
  // A patient or owner to interview: you ask (aloud), they answer (heard), you take notes.
  K.interview = (c, step, ctx) => {
    const P = step.patient, chart = el("div.chart"), hold = el("div"), pic = el("div.scene-stage.side-pic"); let i = 0;
    const look = k => { const id = (step.pics || {})[k]; if (id && root.Scenes.has(id)) { clear(pic); pic.appendChild(root.Scenes.get(id)); } }; // "ask": they listen; "2-0": how they give that answer
    const rows = step.goals.map(g => { const v = el("span.chart-v", "…"); chart.appendChild(el("div.chart-row", el("span.chart-k", g.label), v)); return v; });
    append(c, step.setting ? el("div.setting", mark(step.setting)) : null, step.intro ? el("p", mark(step.intro)) : null, el("div.interview", hold, el("div.side", pic, el("div.task.chartbox", el("h3", step.chartTitle), chart))));
    const voice = () => root.Voice.ready() && !root.Voice.failed();
    (function next() {
      root.Voice.stop(); clear(hold);
      if (i >= step.goals.length) { append(hold, el("div.feedback.ok", el("b", "Entrevista terminada. "), "Sus notas están en la ficha.")); ctx.next("Continuar ▶"); return; }
      const g = step.goals[i], k = i, a = g.answers[Math.floor(Math.random() * g.answers.length)];
      const box = el("div.task"); hold.appendChild(box); look("ask");
      const models = el("div.modelbox", { hidden: true }, el("div.small.muted", g.say.length > 1 ? "Puede decir" : "Puede decirlo así"), g.say.map((s, n) => el("p.am" + (n ? "" : ".big"), { lang: "en" }, s)));
      const rate = el("div.task-actions", { hidden: true });
      const show = button("Ya lo dije. Mostrar", () => { show.remove(); models.hidden = false; rate.hidden = false; if (voice()) root.Voice.say(g.say[0], { speaker: "You" }); rate.querySelector(".go").focus(); }, "primary");
      append(rate, el("span.small.muted", "¿Dijo algo parecido? "), button("Sí", () => answer(true), "primary go"), button("No del todo", () => answer(false), "secondary"));
      append(box, el("div.small.muted", "Pregunta " + (k + 1) + " de " + step.goals.length), el("p.prompt", mark("**Pregunte:** " + g.task)), el("p.small.muted", "Dígalo en inglés, en voz alta, y luego toque el botón."), show, models, rate);
      function answer(ok) {
        ctx.score({ id: step.id + "-say-" + k, self: true }, ok ? 1 : 0); rate.remove(); look(k + "-" + a.pick);
        const item = { q: "Escuche a " + P + ". ¿Qué anota en «" + g.label + "»?", who: P, listen: a.am, options: g.options, answer: a.pick, fixed: true, en: a.en, why: "**" + P + ":** {" + a.am + "}" + (g.why ? " " + g.why : "") };
        box.appendChild(question(item, pts => { ctx.score({ id: step.id + "-hear-" + k, q: "¿Qué dijo? (" + g.label + ")", listen: a.am, who: P, options: g.options, answer: a.pick, fixed: true, en: a.en, why: item.why }, pts); rows[k].textContent = g.options[a.pick]; rows[k].classList.add("filled"); i++; next(); }));
        const go = box.querySelector(".option"); if (go) go.focus({ preventScroll: true });
      }
      show.focus({ preventScroll: true });
    })();
  };

  // Interpreting: someone speaks in one language, you say it in the other, then compare.
  K.interpret = (c, step, ctx) => {
    let i = 0; const hold = el("div"); append(c, el("p", mark(step.prompt)), hold);
    (function show() {
      root.Voice.stop(); if (i >= step.lines.length) { ctx.done(); return; }
      const l = step.lines[i], k = i, heardEn = l.to === "es"; clear(hold);
      const heard = heardEn && root.Voice.ready() && !root.Voice.failed();
      const words = el("p.am.big", { lang: "en", hidden: heard }, heardEn ? l.am : "");
      const said = heardEn ? el("div", words, heard ? el("div.task-actions", soundButtons(l.am, { speaker: l.who, label: "▶ Otra vez", slow: true }), button("Ver las palabras", e => { words.hidden = false; e.currentTarget.remove(); }, "small secondary")) : null)
        : el("p.big", "“" + l.en + "”");
      const ans = el("div.modelbox", { hidden: true }, el("div.small.muted", heardEn ? "En español, por ejemplo" : "En inglés, por ejemplo"), heardEn ? el("p.big", l.en) : el("p.am.big", { lang: "en" }, l.am),
        el("div.task-actions", el("span.small.muted", "¿Transmitió el mensaje? "), button("Sí", () => rate(true), "primary go"), button("Todavía no", () => rate(false), "secondary")));
      const look = button("Ya lo dije. Mostrar", () => { ans.hidden = false; look.remove(); words.hidden = false; if (!heardEn && root.Voice.ready()) root.Voice.say(l.am, { speaker: "You" }); ans.querySelector(".go").focus(); }, "primary");
      const rate = ok => { ctx.score({ id: step.id + "-" + k, self: true }, ok ? 1 : 0); i++; show(); };
      append(hold, el("div.task", el("div.small.muted", (k + 1) + " de " + step.lines.length), el("p.prompt.said-by", faceOf(l.who), el("b", l.who), heardEn ? " habla en inglés. Dígalo en español:" : " habla en español. Dígalo en inglés:"), said, look, ans));
      if (heard) { const t = setTimeout(() => root.Voice.say(l.am, { speaker: l.who }), 300); cleanups.push(() => clearTimeout(t)); }
    })();
  };

  // ---------- The chapter: sections, groups and parts ----------
  const chapterFor = id => CHAPTERS.find(p => p.lessonId === id) || null;
  const decksOf = ch => unitsOf(ch).map(x => x.u).filter(u => u.steps[0].kind === "deck");
  function unitsOf(ch) { const out = []; ch.sections.forEach((s, si) => s.groups.forEach((g, gi) => g.units.forEach(u => out.push({ s, si, g, gi, u, key: s.id + "/" + u.id })))); return out; }
  const base = L => "#/chapter/" + L.id;
  const linkTo = (L, x, n) => base(L) + "/" + x.s.id + "/" + x.u.id + (n ? "/" + n : "");
  const stepMin = x => x.kind === "deck" ? Math.max(1, Math.round(x.words.length * 0.25)) : x.min || 1;
  const minutes = u => Math.max(1, Math.round(u.steps.reduce((n, x) => n + stepMin(x), 0)));
  const isDone = (L, x) => state(L.id, x.key).done > 0;
  const fraction = (L, x) => isDone(L, x) ? 1 : Object.keys(state(L.id, x.key).got).length / x.u.steps.length;
  const shareDone = (L, list) => list.reduce((n, x) => n + fraction(L, x), 0) / list.length;
  const stepTitle = x => x.title || "Tarjetas";
  // Where the learner is, in words: "Grammar 1: I will · Practice".
  const place = x => x.g.number ? x.s.title + " " + x.g.number + ": " + x.g.title + " · " + x.u.title : x.s.title + " · " + (x.u.steps[0].kind === "deck" ? "Tarjetas: " : "") + x.u.title;

  // What the learner is working on, and what for. It is on every screen, so any screen can be the first one.
  const usedIn = (ch, s) => { if (s.id !== "story") return ch.rules || []; const st = unitsOf(ch).find(y => y.u.id === "grammar-here"); return st ? st.u.steps[0].uses.map(u => ruleOf(ch, u.id)) : []; };
  const onOf = (ch, x) => !(ch.rules || []).length ? [] : x.g.number ? ch.rules.filter(r => r.n === x.g.number) : x.s.id === "vocabulary" ? [] : usedIn(ch, x.s);
  function aimBar(ch, x, step) {
    const on = onOf(ch, x), goal = step.kind === "deck" ? "Reconocer estas " + step.words.length + " palabras y frases, y luego decirlas." : step.aim || x.u.what; if (!goal) return null;
    const titles = on.map((r, i) => [i ? " · " : "", mark(r.title)]), work = x.g.number || step.kind === "overview" ? null : x.s.id === "vocabulary" ? "las palabras de esta lección" : x.u.id === "review" ? "toda la lección" : titles;
    const help = on.length && (x.g.number ? !/-explanation$/.test(x.u.id) : x.s.id === "together" && x.u.id !== "review");
    return el("div.aim." + x.s.tag, el("p.nosay", el("b", "Meta: "), mark(goal)), work && work.length ? el("p.small.muted.nosay", x.s.id === "story" ? "Gramática nueva en estas conversaciones: " : "Está trabajando en: ", work) : null,
      help ? el("details.more", el("summary", on.length > 1 ? "Ver las reglas en breve" : "Ver la regla en breve"), on.map(r => el("div.rule-peek", on.length > 1 ? el("h3.nosay", "Gramática " + r.n + ": ", mark(r.title)) : null, ruleBody(r, step)))) : null);
  }

  function run(app, L, ch, x, startAt, helpers) {
    quiet(); clear(app);
    const all = unitsOf(ch), at = all.findIndex(y => y.key === x.key), after = all[at + 1], st = state(L.id, x.key), steps = x.u.steps, N = steps.length;
    if (startAt != null) st.pos = startAt;
    if (st.pos >= N) { st.pos = 0; st.run = null; }
    if (!st.run || (st.pos === 0 && startAt != null)) st.run = { pts: 0, max: 0, missed: [] };
    P(L).last = { key: x.key }; Store.save();
    const top = el("div.ses-top." + x.s.tag), head = el("div"), body = el("div.ses-body"), foot = el("div.ses-foot"), voiceNote = el("div");
    document.body.classList.add("in-session"); append(app, el("div.session." + x.s.tag, top, voiceNote, head, body, foot));
    const drawVoice = () => { clear(voiceNote); const p = root.Voice.problem(); if (p) voiceNote.appendChild(el("p.small.muted.voicenote", p + " Todo lo demás funciona.")); };
    const bar = n => {
      clear(top); append(top, el("div.ses-row", el("b.place", place(x) + (n < N && N > 1 ? " · " + (n + 1) + " de " + N : "")), el("a.small", { href: base(L) + "/" + x.s.id }, "Todo: " + x.s.title), el("a.small", { href: base(L) }, "Parar aquí")), root.UI.progressBar(n / N, "avance en esta parte"));
    };
    const screen = title => { quiet(); drawVoice(); watch(drawVoice); clear(head); clear(body); clear(foot); if (title) head.appendChild(el("h2", title)); root.scrollTo(0, 0); };
    const rate = (text, knew) => { const v = wordOf(L, text); if (!v) return; const b = Store.leitner(v.id); if (!knew || b.due <= Date.now()) Store.rate(v.id, knew); };
    const makeCtx = redo => ({
      L, ch, rate, wordSpans: t => helpers.wordSpans(t, L),
      score(item, pts) {
        if (redo) return; st.run.max++; st.run.pts += pts; if (item.word) rate(item.word, pts === 1);
        if (pts < 1 && !item.self && item.q) { const keep = {}; ["id", "pic", "q", "line", "listen", "options", "answer", "tf", "fixed", "why", "en", "type", "tr", "hints", "word", "grid"].forEach(k => { if (item[k] !== undefined) keep[k] = item[k]; }); if (!st.run.missed.some(m => m.id === keep.id)) st.run.missed.push(keep); }
        Store.save();
      }
    });
    function show() {
      if (st.pos >= N) return close();
      const step = steps[st.pos], here = st.pos; screen(step.kind === "deck" ? x.u.title : step.title); bar(here); append(head, aimBar(ch, x, step));
      const ctx = makeCtx(false); let moved = false;
      ctx.done = () => { if (moved) return; moved = true; st.got[here] = 1; st.pos = here + 1; Store.save(); show(); };
      const main = el("div.foot-main"), side = el("div.foot-side"); append(foot, main, side);
      ctx.next = label => { if (main.firstChild) return; main.appendChild(button(label, ctx.done, "primary go")); side.querySelectorAll(".skip").forEach(b => b.remove()); };
      append(side, here > 0 ? button("◀ Atrás", () => { st.pos = here - 1; Store.save(); show(); }, "small secondary") : null, button("Saltar ▶", () => { if (moved) return; moved = true; st.pos = here + 1; Store.save(); show(); }, "small secondary skip"));
      const c = el("div"); body.appendChild(c); K[step.kind](c, step, ctx);
    }
    function close() {
      const missed = st.run.missed.slice(0, 5);
      if (missed.length && !st.run.redone) {
        screen("Una vez más, las que falló"); bar(N); const c = el("div"); body.appendChild(c);
        sequence(c, missed.map(m => Object.assign({}, m)), makeCtx(true), () => { st.run.redone = true; Store.save(); close(); }); return;
      }
      screen(""); bar(N);
      if (!st.run.closed) { st.run.closed = true; st.run.score = st.run.max ? Math.round(100 * st.run.pts / st.run.max) : null; if (st.run.score != null) st.best = Math.max(st.best || 0, st.run.score); if (Object.keys(st.got).length) st.done++; Store.save(); }
      append(body, el("div.task", el("h2", (x.g.number ? x.g.title + ": " : "") + x.u.title + ": terminado"), st.run.score != null ? el("p", "Esta vez: ", el("b", st.run.score + "%"), st.done > 1 ? ". Su mejor resultado: " + st.best + "%." : ".") : null,
        st.run.missed.length ? el("div", el("p", "Repase estas:"), el("ul", st.run.missed.slice(0, 6).map(m => el("li", mark(m.why || m.q))))) : st.run.max ? el("p.ok", "Acertó todo al primer intento.") : null));
      if (x.g.number && onOf(ch, x).length) append(body, el("h3", "En breve"), onOf(ch, x).map(r => ruleCard(ch, r)));
      if (after) append(body, el("p.muted", "Sigue: " + place(after) + (after.u.what ? ". " + after.u.what : "")));
      append(foot, after ? el("a.btn.primary", { href: linkTo(L, after) }, "Seguir ▶") : el("a.btn.primary", { href: base(L) }, "Volver a la lección ▶"), el("a.btn", { href: base(L) + "/" + x.s.id }, "Todo: " + x.s.title), button("Repetir esta parte", () => { st.run = null; st.pos = 0; Store.save(); run(app, L, ch, x, 0, helpers); }, "secondary"));
    }
    show();
  }

  // ---------- Lesson page and section pages ----------
  const P = L => saved(L.id);
  function nextUp(L, ch) {
    const all = unitsOf(ch), last = P(L).last, i = last ? all.findIndex(x => x.key === last.key) : -1;
    if (i >= 0 && !isDone(L, all[i])) return all[i];
    return all.slice(i + 1).find(x => !isDone(L, x)) || all.find(x => !isDone(L, x)) || null;
  }
  const inside = (L, x) => { const s = state(L.id, x.key); return s.pos > 0 && s.pos < x.u.steps.length; };
  function crumbs(L, s) { return el("p.small.crumbs", el("a", { href: "#/" }, "Todas las lecciones"), " › ", s ? el("a", { href: base(L) }, "Lección " + L.number) : "Lección " + L.number, s ? " › " + s.title : null); }
  function tabs(L, ch, s) { return el("nav.chap-tabs", { "aria-label": "Secciones" }, ch.sections.map((y, i) => el("a." + y.tag + (y === s ? ".active" : ""), { href: base(L) + "/" + y.id, "aria-current": y === s ? "page" : null }, (i + 1) + ". " + y.title))); }

  function home(app, L, ch) {
    quiet(); clear(app); const up = nextUp(L, ch), started = !!P(L).last;
    append(app, el("div.chapter", crumbs(L), el("h1", am(L.titleAm), " · " + ch.title), el("p.big", ch.finalGoal),
      up ? el("div.task-actions", el("a.btn.primary", { href: linkTo(L, up) }, started ? "Continuar ▶" : "Empezar ▶"), el("span.muted", place(up))) : el("p.ok", "Ha terminado todas las partes."), newBox(L, ch),
      ch.sections.map((s, i) => {
        const list = unitsOf(ch).filter(x => x.s === s);
        return el("a.sec-card." + s.tag, { href: base(L) + "/" + s.id }, el("div.sec-num", String(i + 1)), el("div.sec-main", el("div.sec-title", s.title, " ", el("span.am.muted.nosay", s.am)), el("div", s.what), el("div.small.muted", s.contents), root.UI.progressBar(shareDone(L, list), "avance: " + s.title)));
      }),
      el("p.muted", "La primera vez, siga el orden. Todas las partes están abiertas, puede parar en cualquier pantalla y cada una le dice su meta."),
      el("div.menu-links", el("a.btn", { href: base(L) + "/mine" }, "Mis frases y grabaciones"), el("a.btn", { href: "#/lesson/" + L.id + "/test" }, "Prueba de vocabulario"), el("a.btn", { href: "#/manual" }, "Frases y tablas"))));
  }
  // New words and points, and what comes back from earlier lessons.
  const counts = L => { const old = L.vocab.filter(v => metIn(L, v.am)).length; return { fresh: L.vocab.length - old, old }; };
  const reviewList = (ch, ids) => ids.map(id => ruleOf(ch, id)).filter(Boolean).map((r, i) => [i ? " · " : "", mark(r.title), " (", toLesson(r), ")"]);
  function newBox(L, ch) {
    if (!(ch.rules || []).length) return null; const n = counts(L);
    return el("div.task.newbox.nosay", el("h2", "Lo nuevo de esta lección"), el("p", NEW(), " " + n.fresh + " palabras y frases", n.old ? [" · ", REVIEW(), " " + n.old + " que ya ha visto"] : null),
      ch.rules.map(r => el("div.new-row", el("p", NEW(), " ", el("a", { href: base(L) + "/grammar/" + r.n + "-explanation" }, el("b", "Gramática " + r.n + ": ", mark(r.title))), el("br"), mark(r.short)))),
      ch.review.length ? el("div.new-row", el("p", REVIEW(), " " + "Gramática que vuelve: ", reviewList(ch, ch.review), ".")) : null, el("div.task-actions", el("a.btn", { href: base(L) + "/overview" }, "Resumen de gramática")));
  }
  function usesBox(L, ch, s) {
    if (!(ch.rules || []).length) return null; const n = counts(L), names = usedIn(ch, s).map((r, i) => [i ? " · " : "", mark(r.title)]), row = (tag, ...rest) => el("p", tag, " ", rest);
    if (s.id === "vocabulary") return el("div.task.usesbox.nosay", el("h3", "En esta sección"), row(NEW(), n.fresh + " palabras y frases"), n.old ? row(REVIEW(), n.old + " de lecciones anteriores. Las tarjetas dicen cuáles.") : null, el("p.small.muted", "Aquí se trabajan las palabras. Si una frase tiene gramática que no conoce, siga el significado: la sección 3 la explica."));
    const back = s.id === "grammar" ? [...new Set(ch.rules.flatMap(r => r.builds))].filter(id => ruleOf(ch, id) && ruleOf(ch, id).lesson !== L.number) : ch.review;
    return el("div.task.usesbox.nosay", el("h3", s.id === "grammar" ? "En esta sección" : "La gramática de esta sección"), names.length ? row(s.id === "together" ? el("span.tag.new", "Esta lección") : NEW(), names) : null, back.length ? row(REVIEW(), reviewList(ch, back)) : null,
      el("p.small.muted", s.id === "story" ? "Todavía no necesita saber la gramática nueva. Primero siga las conversaciones; la última parte le enseña dónde estaba." : s.id === "grammar" ? "Cada punto va de verlo, a practicarlo, a usarlo." : "Aquí usa toda la lección. Las reglas están a un toque en cada pantalla."), el("p.small", el("a", { href: base(L) + "/overview" }, "Resumen de gramática")));
  }
  // All the grammar of the lesson on one page, to read again later or to print.
  function overview(app, L, ch) {
    quiet(); clear(app); const all = unitsOf(ch), where = r => el("p.small", el("b", "Para practicar: "), all.filter(x => x.g.number === r.n).map((x, i) => [i ? " · " : "", el("a", { href: linkTo(L, x) }, x.u.title)]));
    append(app, el("div.chapter", el("p.small.crumbs", el("a", { href: "#/" }, "Todas las lecciones"), " › ", el("a", { href: base(L) }, "Lección " + L.number), " › " + "Resumen de gramática"), el("h1", "Resumen de gramática: Lección " + L.number),
      el("p.big", "Toda la gramática de esta lección en una página. Vuelva a ella cuando la necesite."), ch.rules.map(r => ruleCard(ch, r, where(r))), ch.review.length ? el("h2", "Vuelve a salir en esta lección") : null, reviewCard(ch, ch.review.map(id => ({ id }))),
      el("div.task-actions", el("a.btn", { href: base(L) }, "Volver a la lección"), button("Imprimir esta página", () => root.print(), "secondary"), el("a.btn", { href: "#/manual" }, "Frases y tablas"))));
  }
  function sectionPage(app, L, ch, s) {
    quiet(); clear(app); const all = unitsOf(ch).filter(x => x.s === s), i = ch.sections.indexOf(s), nextS = ch.sections[i + 1], early = earlier(L);
    const rule = g => { const r = g.number && (ch.rules || []).find(y => y.n === g.number); return r ? [buildsOn(ch, r), el("details.more", el("summary", "La regla en breve"), ruleBody(r))] : null; };
    const row = x => {
      const st = state(L.id, x.key), n = x.u.steps.length;
      return el("div.unit", el("div.unit-top", el("a.btn" + (fraction(L, x) === 0 ? "" : ".secondary"), { href: linkTo(L, x) }, x.u.title), el("span.small.muted", inside(L, x) ? "se quedó en " + (st.pos + 1) + " de " + n : st.done ? "hecho ✓" + (st.best != null ? " mejor: " + st.best + "%" : "") : "unos " + minutes(x.u) + " min")),
        x.u.what ? el("div", x.u.what) : null,
        el("ol.acts", x.u.steps.map((y, k) => el("li" + (st.got[k] ? ".got" : ""), el("a", { href: linkTo(L, x, k + 1) }, stepTitle(y)), y.aim ? el("span.why.nosay", mark(y.aim)) : null)))); // the goal of each step
    };
    const card = x => { const w = x.u.steps[0].words, fresh = w.filter(t => !early.has(AM.normalizeAm(t))).length, box = w.filter(t => { const v = wordOf(L, t); return v && Store.leitner(v.id).box > 1; }).length; return el("a.deck-card", { href: linkTo(L, x) }, el("b", x.u.title), el("span.small.muted", fresh ? [NEW(), " " + fresh, " "] : null, fresh < w.length ? [REVIEW(), " " + (w.length - fresh), " "] : null, "· " + w.length + " palabras"), root.UI.progressBar(box / w.length, "palabras que ya sabe")); };
    append(app, el("div.chapter", crumbs(L, s), tabs(L, ch, s), el("h1", (i + 1) + ". " + s.title + " ", el("span.am.muted", s.am)), el("p.big", s.what), usesBox(L, ch, s),
      s.groups.map(g => {
        const mine = all.filter(x => x.g === g), cards = g.units[0].steps[0].kind === "deck";
        return el("section.group." + s.tag, g.title ? el("h2", el("span", g.number ? g.number + ". " + g.title : g.title), g.am ? el("span.am.muted", " " + g.am) : null) : null, g.what ? el("p", mark(g.what)) : null, rule(g), cards ? el("div.deck-grid", mine.map(card)) : mine.map(row));
      }),
      el("div.task-actions", nextS ? el("a.btn", { href: base(L) + "/" + nextS.id }, "Siguiente sección: " + nextS.title + " ▶") : null, el("a.btn.secondary", { href: base(L) }, "Volver a la lección"))));
  }
  const earlier = L => { const s = new Set(); (root.LESSONS || []).filter(x => x.number < L.number).forEach(x => x.vocab.forEach(v => s.add(AM.normalizeAm(v.am)))); return s; };

  function mine(app, L) {
    quiet(); clear(app); const all = P(L).mine; const list = el("div"); const keys = Object.keys(all).sort((a, b) => all[b].at - all[a].at);
    append(app, el("h1", "Mis frases y grabaciones"), el("p", el("a", { href: base(L) }, "Volver a la lección")),
      keys.length ? keys.map(k => el("div.task", el("div.small.muted", all[k].title + " · " + new Date(all[k].at).toLocaleDateString("es")), el("p.am.big", { lang: "en" }, all[k].text), el("div.task-actions", soundButtons(all[k].text)))) : el("p.muted", "Todavía nada. Aquí se guarda lo que usted escribe en las lecciones."), el("h2", "Grabaciones"), list, el("p.small.muted", "Las grabaciones se quedan en este navegador, en esta computadora. No forman parte de la copia de su avance."));
    if (!root.Rec.supported()) { list.appendChild(el("p.muted", "Este navegador no permite grabar.")); return; }
    const draw = () => root.Rec.list().then(recs => { clear(list); const own = recs.filter(r => r.lesson === L.id).sort((a, b) => b.at - a.at); if (!own.length) list.appendChild(el("p.muted", "Todavía ninguna.")); own.forEach(r => { const url = URL.createObjectURL(r.blob); cleanups.push(() => URL.revokeObjectURL(url)); list.appendChild(el("div.task", el("div.small.muted", (r.title || "") + " · " + new Date(r.at).toLocaleDateString("es")), el("p.am", { lang: "en" }, r.text), el("audio", { controls: true, src: url }), el("div.task-actions", button("Borrar", () => { if (confirm("¿Borrar esta grabación?")) root.Rec.remove(r.id).then(draw); }, "small secondary")))); }); }, () => { clear(list); list.appendChild(el("p.muted", "No se pudieron abrir las grabaciones en este navegador.")); });
    draw();
  }

  // ---------- For app.js ----------
  // parts: section, part, step number
  function open(app, L, parts, helpers) {
    const ch = chapterFor(L.id); if (!ch) return false;
    if (!parts[0]) { home(app, L, ch); return true; }
    if (parts[0] === "overview" && (ch.rules || []).length) { overview(app, L, ch); return true; }
    if (parts[0] === "mine") { mine(app, L); return true; }
    const s = ch.sections.find(y => y.id === parts[0]); if (!s) { home(app, L, ch); return true; }
    const x = parts[1] && unitsOf(ch).find(y => y.key === s.id + "/" + parts[1]); if (!x) { sectionPage(app, L, ch, s); return true; }
    const n = Number(parts[2]); run(app, L, ch, x, n >= 1 && n <= x.u.steps.length ? n - 1 : null, helpers); return true;
  }
  root.Chapter = { open, has: id => !!chapterFor(id), share: L => { const ch = chapterFor(L.id); return ch ? shareDone(L, unitsOf(ch)) : 0; }, leave() { quiet(); document.body.classList.remove("in-session"); } };
})(window);
