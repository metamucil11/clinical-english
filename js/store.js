/* Progress and settings storage (localStorage, wrapped in try/catch). */
(function (root) {
  "use strict";
  const KEY = "englishMedCourse.v1";
  const DEFAULTS = {
    version: 1,
    settings: { showTr: true, showEn: true, fontSize: 100, dark: "auto", unlockAll: false, mastery: true },
    leitner: {}, sections: {}, missed: {}, reviewLater: [], ratings: {}, tests: {}, sectionProgress: {},
    paths: {} // lessons in four sections (js/chapter.js): place, score and the learner's own sentences, by lesson
  };
  let data = null;
  let memoryOnly = false;

  function load() {
    if (data) return data;
    try {
      const raw = root.localStorage ? root.localStorage.getItem(KEY) : null;
      data = raw ? merge(JSON.parse(raw)) : clone(DEFAULTS);
    } catch (e) {
      console.warn("Progress could not be read; using memory only.", e);
      data = clone(DEFAULTS); memoryOnly = true;
    }
    return data;
  }
  function merge(obj) {
    const d = clone(DEFAULTS);
    if (obj && typeof obj === "object") {
      Object.keys(DEFAULTS).forEach(k => { if (obj[k] !== undefined) d[k] = (k === "settings") ? Object.assign({}, DEFAULTS.settings, obj.settings) : obj[k]; });
    }
    return d;
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function save() {
    try { if (root.localStorage) root.localStorage.setItem(KEY, JSON.stringify(load())); }
    catch (e) { if (!memoryOnly) { memoryOnly = true; console.warn("Progress could not be saved.", e); } }
  }

  const Store = {
    get() { return load(); },
    save,
    reset() { data = clone(DEFAULTS); save(); },
    exportJSON() { return JSON.stringify(load(), null, 2); },
    importJSON(text) { const obj = JSON.parse(text); if (!obj || typeof obj !== "object" || obj.version !== 1) throw new Error("no es un archivo de avance de este curso."); data = merge(obj); save(); },
    setting(k, v) { const d = load(); if (v === undefined) return d.settings[k]; d.settings[k] = v; save(); return v; },
    // Leitner boxes 1..5. Correct -> up one box; wrong -> back to box 1.
    leitner(id) { const d = load(); return d.leitner[id] || { box: 1, due: 0, seen: 0, missed: 0 }; },
    rate(id, knew) {
      const d = load(); const L = d.leitner[id] || { box: 1, due: 0, seen: 0, missed: 0 };
      L.seen++;
      if (knew) L.box = Math.min(5, L.box + 1); else { L.box = 1; L.missed++; }
      const days = [0, 0, 1, 3, 7, 14][L.box];
      L.due = Date.now() + days * 86400000;
      d.leitner[id] = L; save(); return L;
    },
    recordItem(lessonId, sectionKey, itemId, correct) {
      const d = load();
      d.sections[lessonId] = d.sections[lessonId] || {};
      const s = d.sections[lessonId][sectionKey] = d.sections[lessonId][sectionKey] || { done: false, items: {} };
      const it = s.items[itemId] = s.items[itemId] || { correct: false, attempts: 0 };
      it.attempts++; if (correct) it.correct = true;
      d.missed[lessonId] = d.missed[lessonId] || [];
      const idx = d.missed[lessonId].indexOf(itemId);
      if (!correct && idx < 0) d.missed[lessonId].push(itemId);
      if (correct && idx >= 0 && it.attempts === 1) d.missed[lessonId].splice(idx, 1);
      save();
    },
    sectionDone(lessonId, sectionKey, done) {
      const d = load(); d.sections[lessonId] = d.sections[lessonId] || {};
      const s = d.sections[lessonId][sectionKey] = d.sections[lessonId][sectionKey] || { done: false, items: {} };
      if (done === undefined) return s.done; s.done = done; save(); return done;
    },
    sectionItems(lessonId, sectionKey) { const d = load(); return ((d.sections[lessonId] || {})[sectionKey] || { items: {} }).items; },
    // Position inside a section's task list, so the learner can resume.
    position(lessonId, sectionKey, pos) {
      const d = load(); d.sectionProgress[lessonId] = d.sectionProgress[lessonId] || {};
      if (pos === undefined) return d.sectionProgress[lessonId][sectionKey] || 0;
      d.sectionProgress[lessonId][sectionKey] = pos; save(); return pos;
    },
    missed(lessonId) { return (load().missed[lessonId] || []).slice(); },
    rating(id, v) { const d = load(); if (v === undefined) return d.ratings[id]; d.ratings[id] = v; save(); return v; },
    reviewLater(ids, remove) {
      const d = load();
      if (ids === undefined) return d.reviewLater.slice();
      (Array.isArray(ids) ? ids : [ids]).forEach(id => {
        const i = d.reviewLater.indexOf(id);
        if (remove) { if (i >= 0) d.reviewLater.splice(i, 1); } else if (i < 0) d.reviewLater.push(id);
      });
      save();
    },
    testResult(lessonId, score, mastered) {
      const d = load(); const t = d.tests[lessonId] || { best: 0, mastered: false, runs: 0 };
      t.runs++; t.best = Math.max(t.best, score); if (mastered) t.mastered = true; d.tests[lessonId] = t; save();
    },
    test(lessonId) { return load().tests[lessonId] || { best: 0, mastered: false, runs: 0 }; },
    memoryOnly() { return memoryOnly; }
  };
  root.Store = Store;
})(window);
