/* Sound: saved files in the audio folder (work offline, made by make-audio.bat), the browser's English
   voices for anything without a file (online ones in Microsoft Edge; without internet, a voice saved on
   the computer), and the learner's own recordings.
   Voice  - Voice.ready(), Voice.say(text, {speaker, rate, onword, onend}), Voice.stop()
   Rec    - Rec.supported(), Rec.start(), Rec.save(id, blob, info), Rec.get(id), Rec.list(), Rec.remove(id)
   Recordings stay in this browser (IndexedDB); they are not part of the exported progress file. */
(function (root) {
  "use strict";
  const synth = root.speechSynthesis || null;
  const MALE = /guy|christopher|eric|roger|steffan|andrew|brian|david|mark|james|george|ryan|thomas|william|liam|connor|mitchell|luke|sam\b/i;
  // Each speaker of a scene has a voice of their own (js/audio-key.js). In Edge these are the ones asked for first.
  const WISH = { w: /jenny/i, v: /aria/i, x: /michelle/i, m: /guy/i, n: /christopher/i, k: /eric/i };
  const KEY = root.AudioKey, FILES = new Set(String(root.AUDIO_FILES || "").split(" ").filter(Boolean)), player = root.Audio ? new root.Audio() : null;
  // The saved files for a text, one for each sentence; null where there is none.
  function filesFor(text, speaker) { const v = KEY.voiceOf(speaker); return KEY.pieces(root.Listen ? root.Listen.clean(text) : text).map(t => [v, "w"].flatMap(x => [t, t.replace(/[?!]+$/, ""), t + "?", t + "!"].map(y => KEY.name(x, y))).find(x => FILES.has(x)) || null); }
  let voices = [];
  const rank = v => /^en[-_]US/i.test(v.lang) ? 0 : /^en[-_]CA/i.test(v.lang) ? 1 : /^en[-_]GB/i.test(v.lang) ? 2 : 3;
  let failed = false;
  // Edge lists its online voices even without internet, where they stay silent. Then only the voices saved on the computer count.
  let downUntil = 0;
  const saved = v => v.localService && !/online/i.test(v.name);
  const usable = () => root.navigator.onLine === false || Date.now() < downUntil ? voices.filter(saved) : voices;
  const tell = () => watchers.slice().forEach(fn => fn());
  root.addEventListener("online", () => { downUntil = 0; failed = false; tell(); }); root.addEventListener("offline", () => tell());
  let turn = 0, cut = null; // cut: tells the one who asked that its sound was stopped
  const watchers = [];
  function refresh() {
    voices = synth ? synth.getVoices().filter(v => /^en(-|_|$)/i.test(v.lang)).sort((a, b) => rank(a) - rank(b) || (/online|natural/i.test(b.name) - /online|natural/i.test(a.name))) : [];
    watchers.slice().forEach(fn => fn());
  }
  if (synth) { refresh(); if (synth.addEventListener) synth.addEventListener("voiceschanged", refresh); }

  const Voice = {
    ready() { return usable().length > 0 || FILES.size > 0; },
    // What to tell the learner when there is no sound; empty when all is well.
    problem() {
      const how = " Para oírlo sin internet en Windows, agregue una voz una sola vez, con internet: Configuración › Hora e idioma › Voz › Agregar voces › Inglés (Estados Unidos).";
      if (!Voice.ready()) return (voices.length ? "Sin internet no hay sonido: esta computadora no tiene guardada una voz en inglés." : "Este navegador no tiene voz en inglés. Abra el curso en Microsoft Edge.") + how;
      return failed ? "La voz no respondió. Cierre el curso y ábralo otra vez en Microsoft Edge." : "";
    },
    offline(text, speaker) { const l = filesFor(text, speaker); return l.length > 0 && l.every(Boolean); },
    failed() { return failed; },
    onchange(fn) { watchers.push(fn); return () => { const i = watchers.indexOf(fn); if (i >= 0) watchers.splice(i, 1); }; },
    stop() { turn++; const c = cut; cut = null; if (c) c(); if (player) player.pause(); if (synth) synth.cancel(); },
    // onend(ok) is always called once, also when nothing can be heard.
    say(text, o) {
      o = o || {}; Voice.stop();
      const list = filesFor(text, o.speaker), full = list.length > 0 && list.every(Boolean);
      if (!player || !(full || (!usable().length && list.some(Boolean)))) { online(text, o); return; }
      const mine = ++turn, queue = list.filter(Boolean); let over = false;
      const end = ok => { if (over) return; over = true; if (mine === turn) cut = null; if (o.onend) o.onend(ok, mine === turn); };
      cut = () => end(false);
      const next = () => {
        if (mine !== turn) { end(false); return; }
        if (!queue.length) { failed = false; end(true); return; }
        player.src = "audio/" + queue.shift() + ".mp3"; player.playbackRate = player.defaultPlaybackRate = o.rate || 1; player.onended = next;
        player.play().catch(e => { if (mine !== turn || e.name === "AbortError" || e.name === "NotAllowedError") { end(false); return; } over = true; cut = null; if (usable().length) online(text, o); else if (o.onend) o.onend(false, true); });
      };
      next();
    }
  };
  function online(text, o) {
      const mine = ++turn;
      let over = false, timer = null;
      const end = ok => { if (over) return; over = true; clearTimeout(timer); if (o.onend) o.onend(ok, mine === turn); };
      const list = usable();
      if (!list.length) { end(false); return; }
      synth.cancel();
      const vo = KEY.voiceOf(o.speaker), man = "mnk".includes(vo), best = list.filter(v => rank(v) === rank(list[0])), wish = best.find(v => WISH[vo].test(v.name) && /online|natural/i.test(v.name));
      const u = new SpeechSynthesisUtterance(text);
      u.voice = wish || best.find(v => MALE.test(v.name) === man) || list[0];
      u.lang = u.voice.lang; u.rate = o.rate || 1;
      if (!wish) u.pitch = { v: 1.12, x: 0.92, n: 0.9, k: 1.08 }[vo] || 1; // no voice of their own here: tell them apart by pitch
      u.onboundary = e => { if (mine === turn && o.onword) o.onword(e.charIndex); };
      u.onend = () => { failed = false; end(true); };
      // An online voice that does not answer: use a saved one for the next minute, starting with this same text.
      const lost = () => {
        if (over) return;
        if (mine === turn && !saved(u.voice)) {
          downUntil = Date.now() + 60000; setTimeout(tell, 60100);
          if (usable().length) { over = true; clearTimeout(timer); synth.cancel(); online(text, o); return; }
        }
        if (mine === turn) { failed = true; synth.cancel(); tell(); } end(false);
      };
      u.onerror = e => { if (e.error === "canceled" || e.error === "interrupted") end(false); else lost(); };
      timer = setTimeout(lost, 9000 + text.length * 260);
      synth.speak(u);
  }

  // ---------- Recordings ----------
  let dbp = null;
  function db() {
    if (!dbp) dbp = new Promise((res, rej) => {
      const q = root.indexedDB.open("englishMedCourse.recordings", 1);
      q.onupgradeneeded = () => q.result.createObjectStore("clips", { keyPath: "id" });
      q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
    });
    return dbp;
  }
  function tx(mode, fn) {
    return db().then(d => new Promise((res, rej) => { const t = d.transaction("clips", mode); const r = fn(t.objectStore("clips")); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }));
  }
  const Rec = {
    supported() { return !!(root.MediaRecorder && root.navigator.mediaDevices && root.navigator.mediaDevices.getUserMedia && root.indexedDB); },
    // Resolves to { stop() } where stop() resolves to the recorded blob.
    start() {
      return root.navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
        const m = new MediaRecorder(stream); const parts = [];
        m.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
        const done = new Promise(res => { m.onstop = () => { stream.getTracks().forEach(t => t.stop()); res(new Blob(parts, { type: m.mimeType })); }; });
        m.start();
        return { stop() { if (m.state !== "inactive") m.stop(); return done; } };
      });
    },
    save(id, blob, info) { return tx("readwrite", s => s.put(Object.assign({ id, blob, at: Date.now() }, info || {}))); },
    get(id) { return tx("readonly", s => s.get(id)); },
    list() { return tx("readonly", s => s.getAll()); },
    remove(id) { return tx("readwrite", s => s.delete(id)); }
  };
  root.Voice = Voice; root.Rec = Rec;
})(window);
