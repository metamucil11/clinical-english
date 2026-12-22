/* Vocabulary test with mixed question types and mastery mode. */
(function (root) {
  "use strict";
  const { el, clear, append, shuffle, sample, am, button, answerInput, progressBar } = root.UI;
  const AM = root.AM, Store = root.Store;

  // words: vocab items; opts: { lessonId (for score), title, onDone, mastery, allWords (distractor pool) }
  function run(container, words, opts) {
    opts = opts || {};
    clear(container);
    if (words.length < 2) { container.appendChild(el("p.muted", "No hay suficientes palabras para una prueba.")); if (opts.onDone) container.appendChild(button("Continuar", opts.onDone)); return; }
    const mastery = opts.mastery !== undefined ? opts.mastery : Store.setting("mastery") !== false;
    const pool = (opts.allWords && opts.allWords.length >= 6 ? opts.allWords : words);
    let pass = 1, queue = [], missedThisPass = [], firstPassMissed = [], firstPassCorrect = 0, totalFirst = words.length, current = null, answered = false;
    const head = el("div.test-head");
    const body = el("div.test-body");
    const foot = el("div.task-actions");
    append(container, opts.title ? el("h3", opts.title) : null, head, body, foot);

    function makeQueue(ws) {
      const q = []; const rest = shuffle(ws);
      // group some words into match-5 questions
      while (rest.length >= 5 && Math.random() < 0.35) { q.push({ type: "match5", words: rest.splice(0, 5) }); }
      rest.forEach(w => { const types = ["mcq-am-en", "mcq-en-am", "type-en", "type-am"]; q.push({ type: types[Math.floor(Math.random() * types.length)], word: w }); });
      return shuffle(q);
    }
    function start(ws) { queue = makeQueue(ws); missedThisPass = []; next(); }
    function next() {
      answered = false; clear(body); clear(foot);
      if (!queue.length) return endPass();
      current = queue.shift();
      const doneCount = (pass === 1 ? totalFirst : passTotal) - queue.length - 1;
      clear(head); append(head, el("div.small.muted", "Vuelta " + pass + (mastery ? " (modo dominio)" : "") + " · pregunta " + (doneCount + 1) + " de " + (pass === 1 ? totalFirst : passTotal)), progressBar(doneCount / (pass === 1 ? totalFirst : passTotal)));
      const q = current;
      let checker;
      if (q.type === "match5") checker = renderMatch(q);
      else if (q.type.startsWith("mcq")) checker = renderMcq(q);
      else checker = renderType(q);
      const checkBtn = button("Comprobar", () => {
        const r = checker.check(); if (r.pending) { msg.textContent = r.msg; return; }
        answered = true; checkBtn.disabled = true; msg.textContent = "";
        body.appendChild(r.el);
        const wordsInQ = q.word ? [q.word] : q.words;
        (r.missedWords || (r.correct ? [] : wordsInQ)).forEach(w => { if (!missedThisPass.includes(w)) missedThisPass.push(w); });
        if (pass === 1) { const okWords = wordsInQ.filter(w => !(r.missedWords || (r.correct ? [] : wordsInQ)).includes(w)); firstPassCorrect += okWords.length; }
        nextBtn.hidden = false; nextBtn.focus();
      }, "check primary");
      const nextBtn = button("Siguiente ▶", next, "primary"); nextBtn.hidden = true;
      const msg = el("span.msg.muted");
      append(foot, checkBtn, nextBtn, msg);
      root.__testCheck = checkBtn;
    }
    let passTotal = 0;
    function endPass() {
      const missed = missedThisPass.slice();
      if (pass === 1) { firstPassMissed = missed.slice(); }
      if (mastery && missed.length) {
        pass++; passTotal = missed.length;
        clear(body); append(body, el("p", "Vuelta " + (pass - 1) + " terminada. Palabras por repetir: " + missed.length + ". Se repiten hasta que las acierte todas en una sola vuelta."));
        clear(foot); append(foot, button("Continuar", () => start(missed), "primary"));
        return;
      }
      finish(missed);
    }
    function finish(missedLast) {
      const score = firstPassCorrect / totalFirst;
      const mastered = mastery && missedLast.length === 0;
      if (opts.lessonId) Store.testResult(opts.lessonId, score, mastered);
      clear(head); clear(body); clear(foot);
      append(body, el("h3", mastered ? "¡Excelente! Las domina todas." : "Prueba terminada"),
        el("p", "Aciertos en la primera vuelta: " + Math.round(score * 100) + "% (" + firstPassCorrect + " de " + totalFirst + ")"),
        mastered ? el("p.ok", "Acertó todas las palabras en una sola vuelta.") : null,
        firstPassMissed.length ? el("div", el("p", "Las que falló en la primera vuelta:"), el("ul.wordlist", firstPassMissed.map(w => el("li", am(w.am), " — " + w.en + (w.tr ? " (" + w.tr + ")" : "")))),
          button("Guardarlas para repasar después", () => { Store.reviewLater(firstPassMissed.map(w => w.id)); body.appendChild(el("p.ok", "Guardadas en «Repasar después».")); }, "secondary small")) : el("p.ok", "Ningún fallo en la primera vuelta."));
      append(foot, button("Repetir la prueba", () => { pass = 1; firstPassCorrect = 0; firstPassMissed = []; start(words); }, "secondary"), opts.onDone ? button("Continuar", opts.onDone, "primary") : null);
    }

    function distractors(w, key, n) {
      const others = pool.filter(x => x.id !== w.id && x[key] && x[key] !== w[key]);
      const seen = new Set([w[key]]); const out = [];
      shuffle(others).forEach(x => { if (out.length < n && !seen.has(x[key])) { seen.add(x[key]); out.push(x); } });
      return out;
    }
    function renderMcq(q) {
      const w = q.word; const amToEn = q.type === "mcq-am-en"; const key = amToEn ? "en" : "am";
      const opts4 = shuffle([w].concat(distractors(w, key, 3)));
      let picked = null;
      const btns = opts4.map(o => el("button.option" + (amToEn ? "" : ".am"), { type: "button", onclick: () => { picked = o; btns.forEach(b => b.classList.remove("selected")); o.btn.classList.add("selected"); } }, o[key]));
      opts4.forEach((o, i) => o.btn = btns[i]);
      append(body, el("p.prompt", amToEn ? "¿Qué significa?" : "¿Cómo se dice en inglés?"), el("p.big" + (amToEn ? ".am" : ""), amToEn ? w.am : w.en), el("div.options", btns));
      return { check() {
        if (!picked) return { pending: true, msg: "Elija una respuesta." };
        const ok = picked === w; btns.forEach(b => b.disabled = true); w.btn.classList.add("right"); if (!ok) picked.btn.classList.add("wrong");
        return { correct: ok, el: root.Exercises.feedback(ok, ok ? "" : "Respuesta: " + w[key] + (w.tr && !amToEn ? " (" + w.tr + ")" : "")) };
      } };
    }
    function renderType(q) {
      const w = q.word; const toEn = q.type === "type-en";
      const ai = answerInput({ mode: toEn ? "en" : "am", placeholder: toEn ? "En español" : "En inglés", onEnter: () => root.__testCheck && root.__testCheck.click() });
      append(body, el("p.prompt", toEn ? "Escríbalo en español:" : "Escríbalo en inglés:"), el("p.big" + (toEn ? ".am" : ""), toEn ? w.am : w.en), ai.el);
      setTimeout(() => ai.focus(), 50);
      return { check() {
        const v = ai.value().trim(); if (!v) return { pending: true, msg: "Escriba una respuesta." };
        let r;
        if (toEn) r = AM.checkEn(v, w.en, w.acceptEs);
        else r = AM.checkAm(v, w.am, w.accept);
        ai.disable(); ai.input.classList.add(r.correct ? "right" : "wrong");
        return { correct: r.correct, el: root.Exercises.feedback(r.correct, r.correct ? (r.note || "") : "Respuesta: " + (toEn ? w.en : w.am + (w.tr ? " (" + w.tr + ")" : ""))) };
      } };
    }
    function renderMatch(q) {
      const ws = q.words; let left = null, matched = 0; const slips = new Set();
      const L = shuffle(ws.map(w => ({ w }))), Rr = shuffle(ws.map(w => ({ w })));
      L.forEach(o => o.el = el("button.option.match.am", { type: "button", onclick: () => { if (o.done) return; left = o; L.forEach(x => x.el.classList.remove("selected")); o.el.classList.add("selected"); } }, o.w.am));
      Rr.forEach(o => o.el = el("button.option.match", { type: "button", onclick: () => {
        if (o.done || !left) return;
        if (left.w === o.w) { left.done = o.done = true; left.el.classList.add("right"); left.el.classList.remove("selected"); o.el.classList.add("right"); matched++; left = null; }
        else { slips.add(left.w); o.el.classList.add("wrong"); setTimeout(() => o.el.classList.remove("wrong"), 500); }
      } }, o.w.en));
      append(body, el("p.prompt", "Una las cinco palabras."), el("div.match-grid", el("div.col", L.map(o => o.el)), el("div.col", Rr.map(o => o.el))));
      return { check() {
        if (matched < ws.length) return { pending: true, msg: "Una primero las cinco." };
        const missedWords = Array.from(slips);
        return { correct: missedWords.length === 0, missedWords, el: root.Exercises.feedback(missedWords.length === 0, missedWords.length ? "Falló en: " + missedWords.map(w => w.am).join(", ") : "") };
      } };
    }
    start(words);
  }
  root.VocabTest = { run };
})(window);
