/* Who is who in the pictures. The same person looks the same in every lesson.   letter: [name in the lessons, name for people who can't see the picture, looks]
   The descriptions are in Spanish: they are read to people who can't see the picture. */
(function (root) {
  const nurse = c => ({ neck: "scrubs", top: c });
  root.Cast = {
    who: {
      g: ["Grace", "Grace", { skin: "#8d5a3c", hair: "bun", hc: "#2a1c1a", f: 1, ear: "#e8c04a", ...nurse("#1f8a83") }],
      m: ["Mr. Miller", "El señor Miller", { skin: "#f0c3a0", hair: "short", hc: "#a7a4a3", top: "#5f7fa8", neck: "shirt", old: 1 }],
      k: ["Katie", "Katie", { skin: "#f4cba9", hair: "long", hc: "#8c4a2a", top: "#d9694f", neck: "round", f: 1 }],
      j: ["Megan", "Megan", { skin: "#f2c6a4", hair: "ponytail", hc: "#b5552b", f: 1, ...nurse("#7b5cab") }],
      w: ["Mrs. Walker", "La señora Walker", { skin: "#a26b49", hair: "curly", hc: "#b9b4b4", top: "#e0a436", neck: "cardigan", f: 1, old: 2, glasses: 1 }],
      d: ["Denise", "Denise", { skin: "#dfa67c", hair: "bob", hc: "#30242a", f: 1, glasses: 1, ...nurse("#2f5b93") }],
      l: ["Luis", "Luis", { skin: "#c98d62", hair: "short", hc: "#231a18", beard: "#2b201d", ...nurse("#3f8f5a") }],
      c: ["Mrs. Carter", "La señora Carter", { skin: "#dfa981", hair: "curly", hc: "#4b2d23", top: "#8e5a9b", neck: "round", f: 1, old: 1 }],
      o: ["Mr. Cooper", "El señor Cooper", { skin: "#e9b994", hair: "cap", hc: "#5d4a3c", cap: "#6a5c39", top: "#8a7a4f", neck: "shirt", beard: "#5d4a3c" }],
      n: ["Mr. Johnson", "El señor Johnson", { skin: "#69412c", hair: "bald", hc: "#e6e2de", top: "#6b7d4f", neck: "round", old: 2, mus: "#e6e2de", glasses: 1 }],
      h: ["Mrs. Johnson", "La señora Johnson", { skin: "#7d4f36", hair: "bob", hc: "#cfc9c5", top: "#a9557b", neck: "cardigan", f: 1, old: 2, glasses: 1 }],
      r: ["Dr. Reed", "La doctora Reed", { skin: "#d9a077", hair: "lowbun", hc: "#3a2620", top: "#58a08b", neck: "coat", f: 1, ear: "#fff" }],
      y: ["Mr. Hayes", "El señor Hayes", { skin: "#7a4b31", hair: "short", hc: "#1d1614", top: "#b9483f", neck: "hoodie", beard: "#1d1614" }],
      p: ["Dr. Patel", "El doctor Patel", { skin: "#b87b52", hair: "short", hc: "#1f1817", top: "#6fa3cf", neck: "coat" }],
      b: ["Mr. Baker", "El señor Baker", { skin: "#e6ad88", hair: "recede", hc: "#8b8580", top: "#b0573f", neck: "shirt", old: 1, mus: "#8b8580" }],
      q: ["Mrs. Baker", "La señora Baker", { skin: "#f2c9a8", hair: "bob", hc: "#a3623a", top: "#5c8a7a", neck: "cardigan", f: 1, old: 1 }],
      a: ["Karen", "Karen", { skin: "#f4cdb0", hair: "bob", hc: "#c9803f", top: "#9a7cc0", neck: "coat", f: 1, glasses: 1 }],
      v: ["Kevin", "Kevin", { skin: "#eebf9b", hair: "boy", hc: "#b98345", top: "#3c6e8f", neck: "hoodie" }],
      t: ["Mr. Turner", "El señor Turner", { skin: "#eebf9b", hair: "short", hc: "#d9cba8", top: "#6c8a5b", neck: "shirt", old: 2 }],
      s: ["Dr. Shah", "La doctora Shah", { skin: "#b67a50", hair: "bun", hc: "#1d1513", f: 1, ...nurse("#93384f") }],
      A: ["Ms. Adams", "La señora Adams", { skin: "#f3c9a8", hair: "bob", hc: "#d8c39a", top: "#7f9fb5", neck: "cardigan", f: 1, old: 2 }],
      E: ["Emily", "Emily", { skin: "#f6d0b1", hair: "long", hc: "#5b3a28", top: "#4f9aa8", neck: "hoodie", f: 1, glasses: 1 }],
      B: ["Mr. Brooks", "El señor Brooks", { skin: "#f1c7a6", hair: "bald", hc: "#c9c2ba", top: "#6d7f94", neck: "cardigan", old: 2 }],
      G: ["Ms. Green", "La señora Green", { skin: "#c68a5f", hair: "curly", hc: "#2b1d1a", top: "#3f8f6b", neck: "v", f: 1 }],
      S: ["Susan", "Susan", { skin: "#f0c4a2", hair: "ponytail", hc: "#3b2a2a", top: "#c85a6a", neck: "v", f: 1 }],
      T: ["Tyler", "Tyler", { skin: "#f3cba8", hair: "boy", hc: "#d9a441", top: "#e08a3c", neck: "hoodie" }],
      R: ["Rosa", "Rosa", { skin: "#cf966b", hair: "long", hc: "#2a1c1a", top: "#d0723f", neck: "cardigan", f: 1 }],
      K: ["boy", "un niño", { skin: "#e6ad88", hair: "boy", hc: "#6e4a30", top: "#4d8ea3", neck: "round", kid: 1 }],
      N: ["girl", "una niña", { skin: "#a26b49", hair: "puffs", hc: "#2a1b18", top: "#f0b23e", neck: "round", kid: 1, f: 1 }],
      Z: ["patient", "un paciente", { skin: "#c08457", hair: "recede", hc: "#8d8784", top: "#b5d9e6", neck: "gown", old: 1 }],
      Y: ["woman patient", "una paciente", { skin: "#d9a077", hair: "long", hc: "#8d857e", top: "#b5d9e6", neck: "gown", f: 1, old: 1 }]
    },
    animals: {
      daisy: { c: "#c98545", d: "#9c5f2c", w: "#fbf1e2", collar: "#c94b4b" }, rocky: { c: "#dcd6cc", d: "#8b8d96", w: "#fff", collar: "#3f8f5a" }, max: { c: "#7a5238", d: "#4a3122", w: "#d9b48a", collar: "#2f5b93", size: 1.14 }, coco: { c: "#4a434b", d: "#2f2a31", w: "#f2ede6", collar: "#e8577a", size: .9 }, stray: { c: "#e0b45a", d: "#b8843a", w: "#fbf1e2", size: .85 },
      misty: { kind: "cat", c: "#a9a4a0", d: "#77726f", w: "#fff" }, kitten: { kind: "cat", c: "#e39a4a", d: "#b8702a", w: "#fff", size: .78 }, nala: { kind: "cat", c: "#8f949c", d: "#6b7079", w: "#fff" }, oliver: { kind: "cat", c: "#4b464a", d: "#2f2b2f", w: "#fff" }
    },
    pets: { "Daisy": "daisy", "Rocky": "rocky", "Max": "max" },
    people: ["T", "G", "R"],
    // who plays whom on the word pictures (people-cards.js)
    roles: { nurse: "g", nurse2: "d", guy: "l", doctor: "p", doc: "r", tech: "j", man: "m", man2: "b", woman: "c", woman2: "G", old: "n", old2: "t", oldman: "B", wife: "h", wife2: "q", owner: "w", young: "T", young2: "v", girl2: "S", dad: "y", boy: "K", girl: "N", cap: "o", inter: "R", dog: "daisy", dog2: "max", dog3: "rocky", cat: "misty" },
    speaking: "habla",
    moods: { calm: "tranquil@", happy: "content@", laugh: "se ríe", warm: "muy content@", ask: "con curiosidad", wow: "sorprendid@", worry: "preocupad@", sad: "triste", sorry: "apenad@", cry: "llora", scared: "asustad@", tired: "cansad@", ill: "enferm@", pain: "con dolor", firm: "firme", angry: "enojad@", think: "pensativ@", doubt: "con dudas", proud: "orgullos@", shy: "con pena", serious: "seri@", gentle: "amable", listen: "escucha", sleep: "con los ojos cerrados", read: "lee" }
  };
})(typeof window === "undefined" ? globalThis : window);
