/* Listen buttons on every piece of English in the course.
   English is whatever the page marks as English: class "am" or lang="en" (made by UI.am(), by
   {curly brackets} in Spanish text, and by the English fields of the lessons). This file watches the
   page and adds a small speaker after it, so new lessons and new exercise types get sound without
   extra work. Uses Voice from js/speech.js.
   - Press once: normal speed. Press the same one again: slowly.
   - Conversations and dialogue boxes also get "Escuchar todo".
   To leave something out, give it the class "nosay". */
(function (root) {
  "use strict";
  const LETTER = /[A-Za-zÁÉÍÓÚÑÜáéíóúñü0-9]/;

  // What the voice should read: the text without marks, with a short pause for a gap.
  function clean(text) {
    let t = String(text == null ? "" : text);
    t = t.replace(/[{}*\[\]]/g, "").replace(/_{2,}|…|\.{3}|[\/=+→·|]/g, ", ").replace(/\s+/g, " ").replace(/\s*,(\s*,)+\s*/g, ", ").replace(/^[\s,;:.]+/, "").replace(/[\s,;:]+$/, "");
    return LETTER.test(t) ? t : "";
  }
  if (typeof module !== "undefined" && module.exports) { module.exports = { clean }; return; }

  const ES = ".am,[lang=en]";
  const SKIP = ".speak,.speaker,.who,.brand,.stepbar,.kb-row,.accent-kb,.tiles,.q-listen,.sayall,.nosay,svg,script,style,textarea,input,select";
  const HUSH = ".speak,.speaker,.who,.review-mark,.en,.en-line,.tr";
  const UNIT = ".dialogue .text,.frame-line,.para";
  const BLOCK = /^(P|DIV|LI|TD|TH|H[1-6]|DD|DT)$/, WRAPS = /^(B|I|EM|STRONG|CODE)$/;
  const GLUE = /^[\s…_\-–+\/,;:]*$/;
  const isEl = n => !!n && n.nodeType === 1;

  function textOf(n) {
    if (n.nodeType === 3) return n.nodeValue;
    if (!isEl(n) || n.hidden || n.matches(HUSH)) return "";
    if (n.tagName === "INPUT") return n.dataset.say || n.value || " , ";
    if (n.classList.contains("gapbox") && !n.matches(".right,.shown,.mine")) return ", ";
    return [...n.childNodes].map(textOf).join("");
  }
  function speakerOf(n) {
    const box = n.closest(".line,.bubble,.tapline,.talkline"); const s = box && box.querySelector(".speaker,.who");
    return s ? s.textContent.replace(/[:\s]+$/, "") : (box && box.dataset.speaker) || "";
  }

  // ---------- One speaker ----------
  let last = null, slow = false;
  function speaker(nodes) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "speak"; b.title = "Escuchar. Toque otra vez para oírlo más lento."; b.setAttribute("aria-label", "Escuchar");
    b.addEventListener("click", e => {
      e.preventDefault(); e.stopPropagation();
      const t = clean(nodes.map(textOf).join("")); if (!t) return;
      slow = last === b && !slow; last = b;
      b.classList.add("playing"); b.classList.toggle("slow", slow);
      root.Voice.say(t, { speaker: speakerOf(nodes[0].nodeType === 1 ? nodes[0] : nodes[0].parentNode), rate: slow ? 0.7 : 1, onend: () => b.classList.remove("playing", "slow") });
    });
    b.addEventListener("keydown", e => e.stopPropagation()); // a flashcard would flip on Space
    return b;
  }

  // ---------- Finding the text ----------
  function piece(n) {
    if (!isEl(n) || n.matches(SKIP) || BLOCK.test(n.tagName)) return false;
    return n.matches(ES) || (WRAPS.test(n.tagName) && n.childNodes.length > 0 && [...n.childNodes].every(c => c.nodeType === 3 ? GLUE.test(c.nodeValue) : piece(c)));
  }
  const glue = n => !!n && n.nodeType === 3 && GLUE.test(n.nodeValue);
  // A button made by soundButtons() in js/chapter.js already reads this text.
  function hasOwn(n) {
    const box = n.closest(".task,.nw,.bubble,.form,.modelbox,.talkline"); if (!box) return false;
    const t = clean(textOf(n)); return [...box.querySelectorAll(".sound")].some(s => s.dataset.text === t);
  }
  function onButton(btn) {
    if (btn.parentNode.classList.contains("saywrap") || !clean(textOf(btn))) return;
    const w = document.createElement("span"); w.className = "saywrap" + (btn.classList.contains("chip") ? " chipwrap" : "");
    // A button with some English inside (a line to tap, an option with an English phrase): read only the English.
    const inner = btn.matches(ES) ? [btn] : [...btn.querySelectorAll(ES)].filter(x => !x.parentNode.closest(ES) && !x.matches(SKIP));
    if (!inner.length) return;
    btn.replaceWith(w); w.append(btn, speaker(inner));
  }
  function onText(c) {
    const unit = c.closest(UNIT) || c;
    if (unit !== c || BLOCK.test(unit.tagName) || unit.matches(UNIT)) {
      if ([...unit.children].some(x => x.classList.contains("speak")) || !clean(textOf(unit)) || hasOwn(unit)) return;
      unit.appendChild(speaker([unit])); return;
    }
    let n = c; while (WRAPS.test(n.parentNode.tagName) && piece(n.parentNode)) n = n.parentNode;
    let a = n, z = n;
    for (let p = a.previousSibling; p; p = p.previousSibling) { if (piece(p)) a = p; else if (!glue(p)) break; }
    for (let p = z.nextSibling; p; p = p.nextSibling) { if (piece(p)) z = p; else if (!glue(p)) break; }
    if (isEl(z.nextSibling) && z.nextSibling.classList.contains("speak")) return;
    const nodes = []; for (let p = a; p; p = p.nextSibling) { nodes.push(p); if (p === z) break; }
    if (!clean(nodes.map(textOf).join("")) || (a === z && hasOwn(a))) return;
    z.after(speaker(nodes));
  }

  // ---------- A whole conversation or dialogue ----------
  let playing = null;
  function stopAll() { if (!playing) return; const p = playing; playing = null; p.line && p.line.classList.remove("saying"); p.draw(); root.Voice.stop(); }
  function wholeBox(box) {
    const lines = () => [...box.querySelectorAll(".line")];
    if (box._say || lines().length < 2) return; box._say = true;
    const bar = document.createElement("div"); bar.className = "sayall";
    const start = rate => {
      stopAll(); const list = lines(), me = playing = { line: null, draw }; draw(); let i = -1;
      (function next() {
        if (me.line) me.line.classList.remove("saying");
        i++; if (playing !== me) return;
        if (i >= list.length || !box.isConnected) { playing = null; draw(); return; }
        const l = me.line = list[i], body = l.querySelector(".text") || [...l.children].find(x => x.matches(".am") && !x.matches(".speaker")), t = body ? clean(textOf(body)) : "";
        if (!t) { next(); return; }
        l.classList.add("saying"); if (l.scrollIntoView) l.scrollIntoView({ block: "nearest" });
        root.Voice.say(t, { speaker: speakerOf(body), rate, onend: ok => { if (playing !== me) return; if (!ok) { l.classList.remove("saying"); playing = null; draw(); return; } setTimeout(next, 300); } });
      })();
    };
    function draw() {
      bar.textContent = ""; const on = playing && playing.draw === draw;
      (on ? [["■ Parar", stopAll]] : [["▶ Escuchar todo", () => start(1)], ["Más lento", () => start(0.7)]]).forEach(([t, fn]) => bar.appendChild(root.UI.button(t, fn, "small secondary")));
    }
    draw(); box.before(bar);
  }

  // ---------- Keeping up with the page ----------
  function pass() {
    document.querySelectorAll(".saywrap").forEach(w => { if (!w.querySelector("button:not(.speak)")) w.remove(); });
    document.querySelectorAll("button:not(.speak)").forEach(b => { if ((b.matches(ES) || b.querySelector(ES)) && !b.closest(SKIP) && !b.matches(".accent-key")) onButton(b); });
    document.querySelectorAll(ES).forEach(c => {
      if (c.matches("button") || c.closest(SKIP + ",button") || (c.parentNode.closest && c.parentNode.closest(ES))) return;
      onText(c);
    });
    document.querySelectorAll(".story,.parallel,.dialogue:not(.roleplay)").forEach(wholeBox);
  }
  const note = document.createElement("p"); note.className = "voicebar small nosay"; note.hidden = true;
  let waited = false;
  function status() {
    const on = root.Voice.ready(); document.documentElement.classList.toggle("voice-on", on);
    note.hidden = on ? !root.Voice.failed() : !waited;
    note.textContent = root.Voice.problem();
  }
  const top = document.querySelector(".topbar"); if (top) top.after(note);
  root.Voice.onchange(status); status(); setTimeout(() => { waited = true; status(); }, 2500);
  const eye = new MutationObserver(() => { pass(); eye.takeRecords(); });
  eye.observe(document.body, { childList: true, subtree: true, characterData: true });
  root.addEventListener("hashchange", () => { stopAll(); root.Voice.stop(); });
  root.Listen = { clean, stop: stopAll };
})(typeof window !== "undefined" ? window : globalThis);
