/* Short ways to write a lesson. Used by content/lesson01.js and the others.
   Kit.lesson({...}) builds two things from one description:
     - window.LESSONS: the words, the goals and the model conversations of the lesson;
     - window.CHAPTERS: the four sections the learner works through.
   The learner speaks Spanish and learns English. Fields that are always English (word, line, model, say ...)
   are plain text. In Spanish text, put English inside {curly brackets}: "Diga {Good morning} antes de las doce."
   That is how the page knows what to show as English and read aloud with the English voice.
   In program code the English text is called "am" and its Spanish translation "en" (field names of the first course). */
window.LESSONS = window.LESSONS || [];
window.CHAPTERS = window.CHAPTERS || [];
window.Kit = (function () {
  // ---------- Words ----------
  // w("wheelchair", "la silla de ruedas", "n", "UÍL-cher", { example: ["…", "…"], note: "…", accept: [...] })
  // The fourth part is the written pronunciation, for people who read Spanish: capitals carry the stress. "" leaves it out.
  const POS = { n: "sustantivo", v: "verbo", p: "frase", a: "adjetivo", r: "adverbio", x: "abreviatura" };
  const w = (word, meaning, pos, said, more) => Object.assign({ es: word, en: meaning, pos: POS[pos] || pos, tr: said || "" }, more);
  // ---------- Questions (inside a list of items) ----------
  const mc = (q, options, answer, why, more) => Object.assign({ q, options, answer, why }, more);            // choose one; English options in {}
  const tf = (line, en, yes, why, more) => Object.assign({ line, en, tf: yes, why }, more);                  // read: true or false
  const tfl = (listen, en, yes, why, more) => Object.assign({ listen, en, tf: yes, why }, more);             // listen: true or false
  const ml = (listen, q, options, answer, why, more) => Object.assign({ listen, q, options, answer, why }, more); // listen, then choose
  const ty = (q, line, answer, accept, hints, why, more) => Object.assign({ type: "type", q, line, answer, accept: accept || [], hints, why }, more);
  const odd = (options, answer, why) => ({ q: "¿Cuál no va con las demás?", grid: true, options: options.map(o => "{" + o + "}"), answer, why });
  // ---------- Speaking prompts ----------
  const sp = (w, es, en, model, modelEn) => ({ who: w, am: es, en, model, modelEn });   // someone says something, you answer
  const ask = (q, model, modelEn) => ({ q, model, modelEn });                           // told in Spanish what to say in English
  // ---------- Steps ----------
  const items = (title, prompt, list, show) => ({ kind: "items", title, prompt, items: list, show });
  const order = (title, prompt, list, why, hint) => ({ kind: "order", title, prompt, items: list, why, hint });
  const match = (title, prompt, pairs, why) => ({ kind: "match", title, prompt, pairs: pairs.map(p => [p[0], /^\{/.test(p[1]) ? p[1] : p[1]]), why });
  // gaps: [answer, clue, why, hint]
  const gap = (title, prompt, text, gaps, extra, extraWhy, en, speaker) => {
    const g = { kind: "gap", title, prompt, text, answer: gaps.map(x => x[0]), cue: gaps.map(x => x[1]), why: gaps.map(x => x[2]), extra, extraWhy, en, speaker };
    if (gaps[0][3]) g.hint = gaps.map(x => x[3]); return g;
  };
  const tap = (title, prompt, lines, asks) => ({ kind: "tap", title, prompt, lines, asks: asks.map(a => ({ q: a[0], line: a[1], why: a[2] })) });
  const still = (title, fn, rows, more) => Object.assign({ kind: "still", title, fn, rows }, more);
  // pairs: [word, word that sounds alike, meaning, meaning]; echo: [English (**bold** = stress), Spanish, tip]
  const pairs = (title, prompt, list) => ({ kind: "pairs", title, prompt, pairs: list });
  const echo = (title, prompt, list) => ({ kind: "echo", title, prompt, items: list.map(x => ({ am: x[0], en: x[1], tip: x[2] })) });
  const table = (title, fn, heads, rows, more) => Object.assign({ kind: "table", title, fn, table: { heads, rows } }, more);
  const build = (title, prompt, names, cols, asks, why, end) => ({ kind: "build", title, prompt, names, cols, asks: asks.map(a => ({ q: a[0], a: a[1] })), why, end });
  const aloud = (title, prompt, list) => ({ kind: "aloud", title, prompt, items: list });
  // lines: ["text before {1} text after", "Spanish", [hint, [en, es], ...], ...]
  const frame = (title, prompt, model, modelEn, lines, more) => Object.assign({ kind: "frame", title, prompt, record: true, model: { am: model, en: modelEn }, lines: lines.map(l => ({ en: l[1], parts: l[0].split(/(\{\d\})/).filter(Boolean).map(t => { const m = /^\{(\d)\}$/.exec(t); if (!m) return t; const c = l[1 + Number(m[1])]; return { hint: c[0], own: true, chips: c.slice(1) }; }) })) }, more);
  const write = (title, prompt, model, modelEn, checklist, more) => Object.assign({ kind: "write", title, prompt, model: { am: model, en: modelEn }, checklist }, more);
  const scene = (title, from, to, before, look, check, pause) => ({ kind: "scene", title, from, to, pics: {}, before, ask: look, check, pause: pause && { at: pause[0], q: pause[1], options: pause.slice(2) } });
  const note = (title, paras, list) => ({ kind: "note", title, read: false, paras: paras.map(p => typeof p === "string" ? { en: p } : { am: p[0], en: p[1] }), items: list || [] });
  const task = (title, item, more) => Object.assign({ kind: "task", title, item }, more);

  // ---------- Conversation practice ----------
  // A conversation where you are the clinician. nodes: name: [their line, Spanish, [what you want to say (in Spanish), your line in English, next] ...]
  // or [their line, Spanish] for the end. With speak: true (the default) you see only what you want to say,
  // say it aloud in English, and then see and hear a model.
  const role = (title, prompt, partner, nodes, more) => {
    const N = {}; Object.keys(nodes).forEach(k => { const n = nodes[k]; N[k] = Object.assign({ partner: n[0], partnerEn: n[1] }, n.length === 2 ? { end: true, note: "Hágala otra vez y dígalo de otra manera." } : { choices: n.slice(2).map(c => ({ en: c[0], text: c[1], next: c[2] })) }); });
    return Object.assign({ kind: "task", title, item: Object.assign({ type: "rolePlay", prompt, partnerName: partner, meName: "You", speak: true, start: Object.keys(nodes)[0], nodes: N }, more && more.item) }, more && more.step);
  };
  // A patient (or owner) you interview. goals: [what to ask (Spanish), [ways to ask it], chart label, chart options (Spanish), [[answer, Spanish, right option], ...]]
  // One answer is picked at random each time, so listen to what they really say.
  const interview = (title, o) => ({ kind: "interview", title, setting: o.setting, patient: o.patient, intro: o.intro, chartTitle: o.chartTitle || "Sus notas",
    goals: o.goals.map(g => ({ task: g[0], say: g[1], label: g[2], options: g[3], answers: g[4].map(a => ({ am: a[0], en: a[1], pick: a[2] })), why: g[5] })) });
  // Interpreting: each line is said by someone in one language; you say it in the other.
  // lines: [who, "English", "Spanish", direction]; direction "es" = they speak English, you say it in Spanish; "en" = they speak Spanish, you say it in English
  const interpret = (title, prompt, lines) => ({ kind: "interpret", title, prompt, lines: lines.map(l => ({ who: l[0], am: l[1], en: l[2], to: l[3] })) });

  // ---------- The lesson ----------
  // A question about a picture (pictures/cards.js, people-cards.js): withPic("w-band", mc("¿Qué es esto?", ...)). The pictures of the conversations are in pictures/stories.js and talks.js.
  const withPic = (p, x) => { x.pic = p; return x; };

  const MIN = { items: x => x.items.length * 0.4, note: x => 0.6 + x.items.length * 0.35, order: () => 0.7, match: x => x.pairs.length * 0.25, gap: x => 0.5 + x.answer.length * 0.25, tap: x => x.asks.length * 0.4, still: () => 0.7, table: () => 1, intro: () => 0.5, scene: x => 0.7 + (x.to - x.from + 1) * 0.2, expr: () => 1, build: x => x.asks.length * 0.45, aloud: x => x.items.length * 0.6, frame: x => 0.8 + x.lines.length * 0.4, write: () => 3, task: () => 3, recall: () => 3, cando: () => 1.5, list: () => 1.5, pairs: x => x.pairs.length * 0.3, echo: x => x.items.length * 0.7, interview: x => 1 + x.goals.length * 1.1, interpret: x => x.lines.length * 0.6 };
  const round = n => Math.max(0.5, Math.round(n * 10) / 10);

  // Who the learner works with (chosen on the main page): "human", "vet" or "both".
  // Anything in a lesson can carry track: "human" or "vet" and is then left out for the other side.
  // track: "team" (co-workers) and parts without a track are for everyone.
  const SIDE = (() => { try { return (JSON.parse(localStorage.getItem("englishMedCourse.v1")) || {}).settings.track || "both"; } catch (e) { return "both"; } })();
  const keep = x => !x || !x.track || SIDE === "both" || x.track === "team" || x.track === SIDE;
  // A text can differ by side: { human: "…", vet: "…", both: "…" }
  const pick = o => o && typeof o === "object" && !Array.isArray(o) ? (o[SIDE] || o.both) : o;
  const forSide = (o, track) => Object.assign(o, track ? { track } : null);

  function lesson(c) {
    const lid = "lesson" + String(c.number).padStart(2, "0"), pre = "l" + String(c.number).padStart(2, "0") + "-";
    // words, from the decks (ids are given to every word first, so they don't change with the side)
    const vocab = []; let n = 0;
    c.words.forEach(g => g.decks.forEach(d => d.words.forEach(x => { x.id = pre + (++n); })));
    const groups = c.words.filter(keep).map(g => Object.assign({}, g, { decks: g.decks.filter(d => keep(d) && keep(g)) })).filter(g => g.decks.length);
    const deckGroups = groups.map((g, gi) => ({ title: "Tarjetas: " + g.title, what: gi ? pick(g.what) : (pick(g.what) || "Empiece aquí. Son las palabras y frases de la lección, en grupos pequeños. Haga unos cuantos, siga adelante y vuelva después a los demás."),
      units: g.decks.map(d => { const list = d.words.map(x => { const v = Object.assign({ id: x.id, am: x.es, tr: x.tr, en: x.en, pos: x.pos, set: d.title, source: "escrito para este curso" }, x.example ? { example: { am: x.example[0], en: x.example[1] } } : null, x.note ? { note: x.note } : null, x.accept ? { accept: x.accept } : null); vocab.push(v); return v.am; });
        return { id: d.id || "cards-" + slug(d.title), title: d.title, steps: [{ kind: "deck", title: d.title, words: list }] }; }) }));
    const lines = c.encounter.lines.map(l => ({ speaker: l[0], am: l[1], en: l[2] }));
    window.LESSONS.push({ id: lid, number: c.number, track: c.track, titleAm: c.titleEn, titleEn: c.titleEs, subtitleEn: pick(c.subtitle), goals: c.goals.filter(g => keep({ track: g[2] })).map(g => ({ en: g[0], am: g[1] })), vocab,
      sections: { story: { episode: { lines, glossary: c.encounter.glossary || {}, left: c.encounter.left || [] }, expressions: (c.encounter.expressions || []).filter(x => keep({ track: x[3] })).map(x => ({ group: x[0], am: x[1], en: x[2] })) }, grammar: { points: [] } } });

    const unit = (id, title, u) => ({ id, title, what: pick(u.what), steps: u.steps, track: u.track });
    const T = ["Explicación", "Práctica", "Úselo"];
    const sections = [
      { id: "vocabulary", tag: "words", title: "Palabras y frases", am: "Words and phrases", what: pick(c.vocabulary.what) || "Las palabras y frases de la lección, y la primera práctica con ellas.", contents: "Tarjetas · Práctica · Le toca a usted",
        groups: deckGroups.concat([{ title: "Práctica", units: [unit("practice", "Práctica", c.vocabulary.practice)] }, { title: "Le toca a usted", units: [unit("yourturn", "Le toca a usted", c.vocabulary.yourturn)] }]) },
      { id: "story", tag: "tale", title: "La consulta", am: "The encounter", what: pick(c.encounter.what),
        groups: [{ units: c.encounter.units.map(u => unit(u.id, u.title, u)) }] },
      { id: "grammar", tag: "pattern", title: "Cómo se dice", am: "How to say it",
        groups: c.grammar.map((g, i) => ({ number: i + 1, title: g.title, am: g.en, what: g.what, track: g.track, units: [g.explain, g.practice, g.use].map((u, k) => unit((i + 1) + "-" + ["explanation", "practice", "use"][k], T[k], u)) })) },
      { id: "together", tag: "make", title: "A conversar", am: "Your turn to talk", what: pick(c.talk.what),
        groups: [{ units: c.talk.units.map(u => unit(u.id, u.title, u)).concat([{ id: "review", title: "Repaso", what: "Las palabras que más le conviene repasar, lo que ya sabe hacer y la lista completa.", steps: [{ kind: "recall", title: "Diez palabras", count: 10 }, { kind: "cando", title: "¿Qué sabe hacer ahora?" }, { kind: "list", title: "Todas las palabras" }] }]) }] }
    ];
    // ids first, on everything, so progress stays put when the side changes
    sections.forEach(s => s.groups.forEach(g => g.units.forEach(u => u.steps.forEach((x, i) => {
      x.nth = i + 1; u.of = u.steps.length; // the place in the lesson file, for the goals (content/overviews.js)
      if (x.kind === "deck") return; const id = x.id || pre + s.id.slice(0, 2) + "-" + u.id + "-" + (x.key || i + 1);
      if (!["recall", "cando", "list", "intro", "expr", "scene", "still", "table"].includes(x.kind)) x.id = id;
      (x.kind === "items" || x.kind === "note" ? x.items : []).forEach((q, k) => { if (!q.id) q.id = id + "-" + (k + 1); });
      if (x.check && !x.check.id) x.check.id = id + "-q"; if (x.item && !x.item.id) x.item.id = id + "-t";
    }))));
    // then leave out the other side
    sections.forEach(s => {
      s.groups = s.groups.filter(keep).map(g => Object.assign(g, { units: g.units.filter(keep).map(u => Object.assign(u, { steps: u.steps.filter(keep).map(x => {
        ["items"].forEach(k => { if (Array.isArray(x[k])) x[k] = x[k].filter(keep); });
        if (x.min == null) x.min = round((MIN[x.kind] || (() => 1))(x)); return x; }).filter(x => !Array.isArray(x.items) || x.items.length) })).filter(u => u.steps.length) })).filter(g => g.units.length);
      if (s.id !== "vocabulary") s.contents = s.id === "grammar" ? s.groups.map(g => g.title).join(" · ") : s.groups[0].units.map(u => u.title).join(" · ");
      if (s.id === "grammar") s.what = ["", "Un punto", "Dos puntos", "Tres puntos", "Cuatro puntos", "Cinco puntos", "Seis puntos"][s.groups.length] + ". Cada uno se explica, se practica y luego se usa en una conversación. El último es de pronunciación.";
    });
    window.CHAPTERS.push({ lessonId: lid, title: c.titleEs, finalGoal: pick(c.goal), short: c.short || {}, parts: [], teacher: [], sections });
  }
  const slug = s => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");  // human(x), vet(x), team(x): mark a step, a question, a deck or a unit for one side
  const human = x => forSide(x, "human"), vet = x => forSide(x, "vet"), team = x => forSide(x, "team");
  return { SIDE, forSide, withPic, human, vet, team, w, mc, tf, tfl, ml, ty, odd, sp, ask, items, order, match, gap, tap, still, table, pairs, echo, build, aloud, frame, write, scene, note, task, role, interview, interpret, lesson,
    intro: (setting, line, cast, tip) => ({ kind: "intro", title: "Antes de escuchar", setting, line, cast, tip }), expr: () => ({ kind: "expr", title: "Expresiones útiles", intro: "Líneas de las conversaciones que usted puede usar, según para qué sirven." }) };
})();
