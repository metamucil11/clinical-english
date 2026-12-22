/* Small DOM helpers. */
(function (root) {
  "use strict";

  // el("div.class#id", {attr: v, onclick: fn}, child, child...)
  function el(spec, attrs, ...children) {
    const m = spec.match(/^([a-z0-9]+)?((?:[.#][\w-]+)*)$/i);
    const tag = (m && m[1]) || "div";
    const node = document.createElement(tag);
    if (m && m[2]) m[2].match(/[.#][\w-]+/g).forEach(t => { if (t[0] === ".") node.classList.add(t.slice(1)); else node.id = t.slice(1); });
    if (attrs && typeof attrs === "object" && !(attrs instanceof Node) && !Array.isArray(attrs)) {
      Object.keys(attrs).forEach(k => {
        const v = attrs[k];
        if (v == null) return;
        if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
        else if (k === "html") node.innerHTML = v;
        else if (k === "style" && typeof v === "object") Object.assign(node.style, v);
        else if (k === "class") node.className = v;
        else if (k in node && k !== "list") { try { node[k] = v; } catch (e) { node.setAttribute(k, v); } }
        else node.setAttribute(k, v);
      });
    } else if (attrs != null) children.unshift(attrs);
    children.flat(Infinity).forEach(c => { if (c == null || c === false) return; node.appendChild(c instanceof Node ? c : document.createTextNode(String(c))); });
    return node;
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); return node; }
  // Null-safe append: skips null/false, flattens arrays, turns strings into text nodes.
  function append(parent, ...nodes) {
    nodes.flat(Infinity).forEach(n => { if (n == null || n === false) return; parent.appendChild(n instanceof Node ? n : document.createTextNode(String(n))); });
    return parent;
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function sample(a, n) { return shuffle(a).slice(0, n); }
  // Minimal markdown-ish: **bold**, line breaks, `code`
  function rich(text) {
    const s = String(text == null ? "" : text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, "<code>$1</code>").replace(/\{([^{}]+)\}/g, '<span class="am" lang="en">$1</span>').replace(/\n/g, "<br>");
    return el("span.rich", { html: s });
  }
  function am(text, cls) { return el("span.am" + (cls ? "." + cls : ""), { lang: "en" }, String(text == null ? "" : text).replace(/^\{([\s\S]*)\}$/, "$1")); }

  // Insert text at the cursor of an input/textarea.
  function insertAtCursor(input, text) {
    const start = input.selectionStart == null ? input.value.length : input.selectionStart;
    const end = input.selectionEnd == null ? start : input.selectionEnd;
    input.value = input.value.slice(0, start) + text + input.value.slice(end);
    const pos = start + text.length;
    input.setSelectionRange(pos, pos);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }

  // Text input. mode: "am" (English, the language learned) | "en" (Spanish)
  function answerInput(opts) {
    opts = opts || {};
    const mode = opts.mode || "am", lang = mode === "am" ? "en" : "es";
    const input = opts.multiline ? el("textarea.answer", { rows: opts.rows || 3, lang, placeholder: opts.placeholder || "", spellcheck: false })
      : el("input.answer", { type: "text", lang, placeholder: opts.placeholder || "", autocomplete: "off", autocapitalize: "off", spellcheck: false });
    if (mode === "am") input.classList.add("am");
    const wrap = el("div.answer-wrap", input);
    if (mode === "am") {
      const hint = el("span.muted.small", "");
      wrap.appendChild(el("div.kb-row", button("▶ Oír lo que escribí", () => { const t = root.Listen ? root.Listen.clean(input.value) : ""; if (t) root.Voice.say(t, {}); else hint.textContent = " primero escriba algo"; }, "small secondary voice-only"), hint));
    }
    input.addEventListener("keydown", e => { if (e.key === "Enter" && (!opts.multiline || e.ctrlKey || e.metaKey)) { e.preventDefault(); if (opts.onEnter) opts.onEnter(); } });
    return { el: wrap, input, value: () => input.value, focus: () => input.focus(), disable: () => { input.disabled = true; } };
  }
  // The written pronunciation of a word, if it has one and the learner wants to see it.
  function said(v) { return v && v.tr && root.Store.setting("showTr") ? el("span.tr.small.muted", { title: "Pronunciación aproximada. La voz manda." }, " " + v.tr) : null; }

  function button(label, onclick, cls) { return el("button.btn" + (cls ? "." + String(cls).trim().split(/\s+/).join(".") : ""), { type: "button", onclick }, label); }
  function progressBar(frac, label) {
    const p = Math.max(0, Math.min(1, frac || 0));
    return el("div.progress", { role: "progressbar", "aria-valuenow": Math.round(p * 100), "aria-valuemin": 0, "aria-valuemax": 100, title: label || "" }, el("div.progress-fill", { style: { width: (p * 100) + "%" } }));
  }
  function reviewMark(item) { return item && item.needsReview ? el("span.review-mark", { title: "Por confirmar con un hablante nativo." }, "por confirmar") : null; }

  root.UI = { el, clear, append, shuffle, sample, rich, am, insertAtCursor, answerInput, said, button, progressBar, reviewMark };
})(window);
