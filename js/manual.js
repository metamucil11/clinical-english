/* Phrasebook and tables: every word and phrase of the course, searchable, with sound; and every
   grammar table of the lessons on one page. Route: #/manual (phrasebook) and #/manual/tables. */
(function (root) {
  "use strict";
  const { el, clear, append, am } = root.UI;
  const AM = root.AM;
  const lessons = () => (root.LESSONS || []).slice().sort((a, b) => a.number - b.number);
  const TRACK = {};

  function tabs(here) {
    return el("nav.chap-tabs", { "aria-label": "Partes" }, [["", "Frases"], ["tables", "Tablas"]].map(([k, t]) => el("a" + (k === here ? ".active" : ""), { href: "#/manual" + (k ? "/" + k : "") }, t)));
  }
  // English and Spanish, without accents and capitals, so that "dolor de cabeza" finds "Dolor de cabeza".
  const key = s => AM.loose(String(s || "")) + " " + String(s || "").toLowerCase();

  function phrasebook(c) {
    const search = el("input.answer", { type: "search", placeholder: "Busque en español o en inglés, por ejemplo: dolor, pain, alergia", autocomplete: "off", spellcheck: false });
    const list = el("div"), count = el("p.small.muted");
    append(c, el("h1", "Frases y tablas"), el("p.muted", "Todas las palabras y frases de las lecciones, y las líneas útiles de las conversaciones. Escriba para buscar y toque el altavoz para oír."), tabs(""), search, count, list);
    const groups = [];
    lessons().forEach(L => {
      const sets = {}; (L.vocab || []).forEach(v => { (sets[v.set] = sets[v.set] || []).push([v.am, v.en, v]); });
      ((L.sections.story || {}).expressions || []).forEach(x => { const g = "De las conversaciones: " + x.group; (sets[g] = sets[g] || []).push([x.am, x.en]); });
      Object.keys(sets).forEach(s => groups.push({ lesson: L, set: s, rows: sets[s] }));
    });
    function draw() {
      const q = AM.loose(search.value.trim()); clear(list); let n = 0, lastL = null;
      groups.forEach(g => {
        const rows = q ? g.rows.filter(r => key(r[0] + " " + r[1]).includes(q)) : g.rows; if (!rows.length) return;
        if (g.lesson !== lastL) { lastL = g.lesson; list.appendChild(el("h2", "Lección " + g.lesson.number + " · " + g.lesson.titleEn, el("span.small.muted", " " + (TRACK[g.lesson.track] || "")))); }
        n += rows.length;
        list.appendChild(el("div.task", el("h3", g.set), el("div.wordrows", rows.map(r => el("div.wordrow", el("span", am(r[0]), root.UI.said(r[2])), el("span", r[1]))))));
      });
      count.textContent = q ? n + " encontradas" : n + " palabras y frases";
      if (!n) list.appendChild(el("p.muted", "No se encontró nada. Pruebe con una palabra más corta, en español o en inglés."));
    }
    search.addEventListener("input", draw); draw(); setTimeout(() => search.focus(), 50);
  }

  function tables(c) {
    append(c, el("h1", "Tablas"), el("p.muted", "Las tablas de gramática de las lecciones, en un solo lugar."), tabs("tables"));
    const mark = s => root.UI.rich(s);
    (root.CHAPTERS || []).slice().sort((a, b) => a.lessonId.localeCompare(b.lessonId)).forEach(ch => {
      const L = lessons().find(x => x.id === ch.lessonId), found = [];
      ch.sections.forEach(s => s.groups.forEach(g => g.units.forEach(u => u.steps.forEach(x => { if (x.kind === "table" || x.kind === "still") found.push({ g, x }); }))));
      if (!found.length) return;
      c.appendChild(el("h2", "Lección " + L.number + " · " + L.titleEn));
      found.forEach(({ g, x }) => c.appendChild(el("div.task", el("h3", (g.title ? g.title + ": " : "") + x.title), x.fn ? el("p", mark(x.fn)) : null,
        x.table ? el("div.table-wrap", el("table.forms-table", x.table.heads ? el("thead", el("tr", x.table.heads.map(h => el("th", mark(h))))) : null, el("tbody", x.table.rows.map(r => el("tr", r.map((v, i) => el("td" + (i === 0 ? ".key" : ""), mark(v)))))))) : null,
        x.rows ? el("div.wordrows", x.rows.map(r => el("div.wordrow", el("span", r[0]), el("span", am(String(r[1]).replace(/\*\*|\[|\]/g, "")))))) : null)));
    });
  }

  root.Manual = { render(c, part) { if (part === "tables") tables(c); else phrasebook(c); } };
})(window);
