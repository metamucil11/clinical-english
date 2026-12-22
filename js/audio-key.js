/* The names of the saved sound files. Used by the page (js/speech.js) and by tools/make-audio.js,
   so both always agree on how a text is cut into pieces and what each file is called.
   Voices: w, v, x = three women (Jenny, Aria, Michelle); m, n, k = three men (Guy, Christopher, Eric).
   Nobody shares a voice with someone in the same conversation. "You" is the learner's model voice. */
(function (root) {
  "use strict";
  // Every speaker of the course has a voice here; tests/run-tests.js checks it.
  const CAST = {
    // hospital staff, clinic staff, co-workers
    "You": "w", "Grace": "w", "Dr. Patel": "m", "Megan": "w", "Dr. Reed": "v", "Denise": "w", "Karen": "v", "Dr. Shah": "v", "Luis": "m",
    // patients and families
    "Mr. Miller": "n", "Katie": "v", "Mrs. Carter": "v", "Mr. Johnson": "k", "Mrs. Johnson": "x", "Mr. Baker": "n", "Mrs. Baker": "x",
    "Mr. Turner": "k", "Kevin": "n", "Ms. Adams": "v", "Susan": "x", "Mr. Brooks": "n", "Rosa": "v",
    // owners
    "Mrs. Walker": "x", "Mr. Hayes": "m", "Mr. Cooper": "k", "Emily": "x", "Tyler": "n", "Ms. Green": "x"
  };
  const SENTENCE = /(?<=[.?!])(?<!\b(?:Mr|Mrs|Ms|Dr)\.)\s+/;
  const AudioKey = {
    CAST, SENTENCE,
    voiceOf: speaker => Object.prototype.hasOwnProperty.call(CAST, speaker) ? CAST[speaker] : "w",
    // One piece for each sentence. "Mr." and "a.m." do not end one.
    pieces(text) {
      return String(text).replace(/[‘’]/g, "'").replace(/\b(Mr|Mrs|Ms|Dr)\./g, "$1").replace(/\ba\.m\./g, "AM").replace(/\bp\.m\./g, "PM").replace(/[{}*\[\]«»“”"()]/g, " ").replace(/\s[—–-]\s/g, ", ").replace(/\s*[→…]\s*/g, ", ").replace(/([?!.])[?!.]+/g, "$1").replace(/\s+/g, " ").replace(/ +(?=[,;.?!])/g, "")
        .split(/(?<=[.?!])\s+/).map(t => t.replace(/[.\s,;:]+$/, "").replace(/^[\s,;:.]+/, "").trim()).filter(t => /[A-Za-z0-9]/.test(t));
    },
    name(voice, piece) {
      let a = 0xdeadbeef, b = 0x41c6ce57; const s = voice + "|" + piece;
      for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
      a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
      return voice + (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
    }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = AudioKey;
  root.AudioKey = AudioKey;
})(typeof window !== "undefined" ? window : globalThis);
