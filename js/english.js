/* English text helpers: checking typed answers. The rest of the program calls this module root.AM
   (the name it had in the first course), so the shared engine files need no changes for it.
   - Capitals and punctuation don't matter.
   - Contractions and full forms are the same answer: I'm = I am, doesn't = does not, she's = she is / she has.
   - A missing apostrophe or hyphen counts, with a note that shows the exact spelling.
   - One wrong letter inside a long word counts, with a note. But a wrong ENDING does not (work / works,
     take / taking), nor another form of a verb (write / wrote): that is the grammar being practiced. */
(function (root) {
  "use strict";

  const strip = s => String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
  const NUMBERS = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60 };
  // Lower case, no punctuation, single spaces. Every kind of apostrophe a keyboard can make becomes '.
  function normalizeAm(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/[‘’´`]/g, "'").replace(/[{}*\[\]]/g, "").replace(/\b([ap])\.\s?m\b\.?/g, "$1m").replace(/[¿¡?!.,;:"“”«»()…\-–—\/]/g, " ").replace(/\s+/g, " ").trim();
  }
  const loose = s => strip(normalizeAm(s)).replace(/'/g, "");
  function editDistance(a, b) {
    const d = []; for (let i = 0; i <= a.length; i++) d[i] = [i];
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  // All the ways a text reads once contractions are opened up.
  function forms(s) {
    const t = normalizeAm(s).replace(/\b(?:can't|cannot)\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not").replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will").replace(/\blet's\b/g, "let us")
      .replace(/\bokay\b/g, "ok").replace(/\b[a-z]+\b/g, w => Object.prototype.hasOwnProperty.call(NUMBERS, w) ? String(NUMBERS[w]) : w).replace(/\bmilligrams?\b/g, "mg").replace(/\bmilliliters?\b/g, "ml");
    let out = [t];
    [[/'s\b/, [" is", " has", "_s"]], [/'d\b/, [" would", " had"]]].forEach(([re, ways]) => {
      for (let n = 0; n < 4 && out.some(x => re.test(x)); n++) out = out.flatMap(x => re.test(x) ? ways.map(w => x.replace(re, w)) : [x]).slice(0, 60);
    });
    return out;
  }
  // Accepted answers may list choices with " / ". The "to" of a verb in the word list can be left out.
  function candidates(expected, accept) {
    const out = [];
    [expected].concat(accept || []).forEach(c => { if (c == null) return; c = String(c); out.push(c); if (/ \/ /.test(c)) c.split(/\s+\/\s+/).forEach(x => out.push(x)); });
    out.slice().forEach(c => { if (/^(to|the|an?) /i.test(c)) out.push(c.replace(/^\S+ /, "")); });
    return out;
  }
  const OTHER_FORMS = new Set("write wrote written drink drank drunk begin began begun swim swam swum swell swelled swollen shake shook shaken wake woke woken speak spoke spoken break broke broken choose chose chosen drive drove driven those these there their where were while which whose three throw threw thrown sense since quite quiet diner dinner breath breathe patience patients weight wait weigh through thought though cough caught bring brought blood bleed stool still child chill".split(" "));
  // One word misspelled by one letter, not at its end, and not turned into another word.
  function slip(input, expected) {
    const a = loose(input).split(" "), b = loose(expected).split(" "); if (a.length !== b.length) return false;
    const off = b.map((w, i) => i).filter(i => a[i] !== b[i]); if (off.length !== 1) return false;
    const x = a[off[0]], y = b[off[0]]; if (y.length < 5 || OTHER_FORMS.has(x)) return false;
    return x.slice(-2) === y.slice(-2) && editDistance(x, y) === 1;
  }
  const show = c => c.replace(/[{}*]/g, "");
  function checkAm(input, expected, accept) {
    if (!normalizeAm(input)) return { correct: false, exact: false };
    const cands = candidates(expected, accept), mine = new Set(forms(input));
    for (const c of cands) if (forms(c).some(f => mine.has(f))) return { correct: true, exact: true };
    for (const c of cands) if (loose(c) === loose(input)) return { correct: true, exact: false, note: "Fíjese en cómo se escribe: " + show(c) };
    for (const c of cands) if (slip(input, c)) return { correct: true, exact: false, note: "Con un pequeño error de ortografía. Se escribe: " + show(c) };
    return { correct: false, exact: false };
  }

  // Answers typed in Spanish: no accents, no articles; any one of the meanings listed is enough.
  function enKey(s) {
    return strip(String(s || "").toLowerCase()).replace(/\([^)]*\)/g, " ").replace(/[^a-z0-9 ]+/g, " ").replace(/\b(el|la|los|las|un|una|unos|unas)\b/g, " ").replace(/\s+/g, " ").trim();
  }
  function checkEn(input, expected, accept) {
    const cands = [];
    [expected].concat(accept || []).forEach(c => { if (c) { cands.push(c); String(c).replace(/\([^)]*\)/g, " ").split(/\s*[;,\/]\s*|\s+o\s+/).forEach(x => cands.push(x)); } });
    const k = enKey(input); if (!k) return { correct: false };
    return { correct: cands.some(c => enKey(c) === k) };
  }

  // The words a tapped word may be listed under: "hurts" → hurt, "ladies" → lady, "stopped" → stop.
  // How a word from content/dictionary.js is written on the page: names, days, months and "I" keep their capital.
  function showWord(k, meaning) {
    if (/^(?:id|ct)$/.test(k)) return k.toUpperCase();
    return /\((?:nombre|apellido)\)/.test(meaning) || /^i(?:'|$)|^(?:mr|mrs|ms|dr|english|friday|sunday|march|april)$/.test(k) ? k[0].toUpperCase() + k.slice(1) : k;
  }
  function wordCandidates(word) {
    const base = normalizeAm(word).replace(/^'+|'+$/g, ""), out = [base], add = x => { if (x.length > 1) out.push(x); };
    if (/'/.test(base)) add(base.replace(/'.*$/, ""));
    const w = base.replace(/'s$/, "");
    if (/ies$/.test(w)) add(w.replace(/ies$/, "y"));
    if (/ied$/.test(w)) add(w.replace(/ied$/, "y"));
    if (/es$/.test(w)) add(w.replace(/es$/, ""));
    if (/s$/.test(w)) add(w.replace(/s$/, ""));
    [/ed$/, /ing$/, /er$/].forEach(re => { if (re.test(w) && w.length > 4) { const r = w.replace(re, ""); add(r); add(r + "e"); if (/(.)\1$/.test(r)) add(r.slice(0, -1)); } });
    if (/ly$/.test(w)) add(w.replace(/ly$/, ""));
    return out.filter((x, i) => x && out.indexOf(x) === i);
  }
  const homophoneFold = s => s;

  const AM = { normalizeAm, checkAm, checkEn, enKey, editDistance, wordCandidates, showWord, homophoneFold, strip, loose, forms };
  if (typeof module !== "undefined" && module.exports) module.exports = AM;
  root.AM = AM;
})(typeof window !== "undefined" ? window : globalThis);
