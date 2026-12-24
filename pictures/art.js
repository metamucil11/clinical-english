/* The drawing kit and the cartoon people. Everything is drawn in code (SVG), so it works offline. Canvas: 800 x 480.
   The people are kept simple on purpose: a clear face and one clear gesture. See MOODS and GEST for what they can do. */
(function (root) {
  "use strict";
  const W = 800, H = 480;
  let defs = [], n = 0, seed = 1;
  const r1 = v => Math.round(v * 10) / 10;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, t) => "#" + hex(a).map((v, i) => Math.max(0, Math.min(255, Math.round(v + (hex(b)[i] - v) * t))).toString(16).padStart(2, "0")).join("");
  const dark = (c, t) => mix(c, "#1c0f14", t), light = (c, t) => mix(c, "#fff3dc", t);
  const id = () => "~" + (++n);
  // gradients: lin([[0,"#…"],[1,"#…"]], x1,y1,x2,y2)  rad([[…]], cx, cy, r)
  const stops = s => s.map(x => `<stop offset="${x[0]}" stop-color="${x[1]}"${x[2] != null ? ` stop-opacity="${x[2]}"` : ""}/>`).join("");
  const lin = (s, x1, y1, x2, y2) => { const i = id(); defs.push(`<linearGradient id="${i}" x1="${x1 || 0}" y1="${y1 || 0}" x2="${x2 == null ? 0 : x2}" y2="${y2 == null ? 1 : y2}">${stops(s)}</linearGradient>`); return `url(#${i})`; };
  const rad = (s, cx, cy, r) => { const i = id(); defs.push(`<radialGradient id="${i}" cx="${cx == null ? .5 : cx}" cy="${cy == null ? .5 : cy}" r="${r || .5}">${stops(s)}</radialGradient>`); return `url(#${i})`; };
  const clip = d => { const i = id(); defs.push(`<clipPath id="${i}"><path d="${d}"/></clipPath>`); return `clip-path="url(#${i})"`; };
  const p = (d, fill, more) => `<path d="${d}" fill="${fill || "none"}"${more ? " " + more : ""}/>`;
  const ln = (d, c, w, o) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round"${o != null ? ` opacity="${o}"` : ""}/>`;
  const el = (x, y, rx, ry, fill, more) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${more ? " " + more : ""}/>`;
  const rc = (x, y, w, h, fill, r, more) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${r ? ` rx="${r}"` : ""}${more ? " " + more : ""}/>`;
  const at = (x, y, s, inner, rot) => `<g transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${r1(rot)})` : ""}${s && s !== 1 ? (Array.isArray(s) ? ` scale(${s[0]} ${s[1]})` : ` scale(${s})`) : ""}">${inner}</g>`;
  const soft = (x, y, rx, ry, c, o) => el(x, y, rx, ry, rad([[0, c, o == null ? .4 : o], [1, c, 0]]));

  // ---------- The cast. The same person looks the same in every lesson. ----------
  const CAST = {}; // filled in cast.js

  // ---------- People: simple cartoon figures ----------
  // A figure is drawn looking to the right and mirrored when it looks to the left (d: -1). Origin: the hollow of the neck.
  //   Art.person("Ana", { x, y, s, d, mood, g, item, talk })   mood: see MOODS   g: see GEST   item: what the hand holds, see ITEMS
  const INK = "#2b1b18";
  // eye: dot, wide, arc (smiling), shut, half, up, down, tight.  b: brows [inner up, outer up] of the near and the far eye.  m: mouth, t: mouth while talking
  const MOODS = {
    calm: { e: "dot", b: [0, 0], m: "smile", t: "open" }, happy: { e: "dot", b: [3, 3], m: "wide", t: "grin", ch: .35 }, laugh: { e: "arc", b: [5, 4], m: "big", t: "big", ch: .5 },
    warm: { e: "arc", b: [3, 2], m: "wide", t: "grin", ch: .6 }, ask: { e: "dot", b: [2, 1], b2: [8, 7], m: "small", t: "open" }, wow: { e: "wide", b: [9, 8], m: "o", t: "O" },
    worry: { e: "dot", b: [9, -4], m: "frown", t: "sadopen" }, sad: { e: "down", b: [9, -6], m: "frown", t: "sadopen" }, sorry: { e: "down", b: [10, -5], m: "wavy", t: "sadopen", ch: .4 },
    cry: { e: "shut", b: [10, -3], m: "sadopen", t: "sadopen", tear: 1, ch: .4 }, scared: { e: "wide", b: [11, 0], m: "teeth", t: "O" }, tired: { e: "half", b: [3, -5], m: "flat", t: "open", bag: 1 },
    ill: { e: "half", b: [8, -5], m: "wavy", t: "sadopen", ch: .7, bag: 1, sweat: 1 }, pain: { e: "tight", b: [-5, 3], m: "teeth", t: "teeth" }, firm: { e: "dot", b: [-5, 3], m: "flat", t: "open" },
    angry: { e: "dot", b: [-9, 5], m: "frown", t: "sadopen" }, think: { e: "up", b: [1, 2], b2: [7, 6], m: "side", t: "open" }, doubt: { e: "half", b: [-3, 1], b2: [9, 7], m: "side", t: "open" },
    proud: { e: "shut", b: [6, 5], m: "wide", t: "grin", ch: .3 }, shy: { e: "down", b: [6, 1], m: "smile", t: "open", ch: .9 }, serious: { e: "dot", b: [4, -1], m: "flat", t: "open" },
    gentle: { e: "dot", b: [6, 0], m: "smile", t: "open", ch: .2 }, listen: { e: "dot", b: [2, 1], m: "smile", t: "open" }, sleep: { e: "shut", b: [0, 0], m: "small", t: "o" }, read: { e: "down", b: [2, 1], m: "small", t: "open" }
  };
  const O = (d, fill, w) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w || 4}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const Oe = (x, y, rx, ry, fill, w) => el(x, y, rx, ry, fill, `stroke="${INK}" stroke-width="${w || 4}"`);

  // ---------- Head. Origin: its middle. ----------
  function mouth(k, dark0) {
    const x = 13, y = 26, L = (d, w) => ln(d, INK, w || 4), red = "#7a2320", tongue = "#d8655c";
    switch (k) {
      case "smile": return L(`M${x - 11},${y - 1} Q${x},${y + 9} ${x + 11},${y - 2}`);
      case "wide": return L(`M${x - 16},${y - 4} Q${x},${y + 14} ${x + 15},${y - 5}`);
      case "small": return L(`M${x - 6},${y + 1} Q${x},${y + 4} ${x + 7},${y}`);
      case "flat": return L(`M${x - 10},${y + 1} H${x + 10}`);
      case "side": return L(`M${x - 8},${y + 4} Q${x + 2},${y + 3} ${x + 11},${y - 3}`);
      case "frown": return L(`M${x - 11},${y + 6} Q${x},${y - 5} ${x + 11},${y + 5}`);
      case "wavy": return L(`M${x - 13},${y + 3} q5,-7 9,0 t9,0 t8,-1`);
      case "open": return O(`M${x - 10},${y - 2} Q${x},${y - 5} ${x + 10},${y - 3} Q${x + 9},${y + 12} ${x},${y + 12} Q${x - 9},${y + 11} ${x - 10},${y - 2}Z`, red, 3.4) + el(x, y + 8, 5, 3, tongue);
      case "grin": return O(`M${x - 15},${y - 5} Q${x},${y} ${x + 15},${y - 6} Q${x + 12},${y + 15} ${x},${y + 15} Q${x - 13},${y + 14} ${x - 15},${y - 5}Z`, red, 3.4) + p(`M${x - 12},${y - 3} Q${x},${y + 2} ${x + 12},${y - 4} L${x + 11},${y + 2} Q${x},${y + 6} ${x - 11},${y + 2}Z`, "#fff") + el(x, y + 11, 6, 3, tongue);
      case "big": return O(`M${x - 19},${y - 8} Q${x},${y - 2} ${x + 18},${y - 9} Q${x + 15},${y + 19} ${x - 1},${y + 19} Q${x - 16},${y + 18} ${x - 19},${y - 8}Z`, red, 3.6) + p(`M${x - 16},${y - 5} Q${x},${y} ${x + 15},${y - 6} L${x + 13},${y + 1} Q${x},${y + 6} ${x - 14},${y + 2}Z`, "#fff") + el(x - 1, y + 13, 8, 4, tongue);
      case "o": return Oe(x, y + 3, 6, 7, red, 3.4);
      case "O": return Oe(x, y + 5, 9, 12, red, 3.6) + el(x, y + 12, 5, 3, tongue);
      case "sadopen": return O(`M${x - 11},${y + 9} Q${x},${y - 9} ${x + 11},${y + 8} Q${x},${y + 13} ${x - 11},${y + 9}Z`, red, 3.4);
      case "teeth": return O(`M${x - 14},${y - 2} Q${x},${y - 5} ${x + 14},${y - 3} L${x + 13},${y + 9} Q${x},${y + 12} ${x - 13},${y + 9}Z`, "#fff", 3.4) + ln(`M${x - 13},${y + 3} H${x + 13} M${x - 5},${y - 3} V${y + 10} M${x + 5},${y - 3} V${y + 10}`, INK, 1.8);
    }
    return "";
  }
  function eyes(M, c) {
    const xs = [-9, 31], y = 1; let s = "";
    xs.forEach((x, i) => {
      const far = i === 1, k = far ? .92 : 1;
      switch (M.e) {
        case "wide": s += Oe(x, y, 11 * k, 13, "#fff", 3.2) + el(x + 1, y, 4.4, 5, INK); break;
        case "arc": s += ln(`M${x - 9 * k},${y + 4} Q${x},${y - 9} ${x + 9 * k},${y + 4}`, INK, 4.4); break;
        case "shut": s += ln(`M${x - 9 * k},${y - 1} Q${x},${y + 8} ${x + 9 * k},${y - 1}`, INK, 4.2); break;
        case "tight": s += ln(far ? `M${x + 8},${y - 7} L${x - 6},${y} L${x + 8},${y + 7}` : `M${x - 8},${y - 7} L${x + 6},${y} L${x - 8},${y + 7}`, INK, 4.2); break;
        case "half": s += el(x, y + 2, 5.8 * k, 7, INK) + p(`M${x - 11},${y - 9} H${x + 11} V${y + 1} H${x - 11}Z`, c.skin) + ln(`M${x - 9},${y + 1} H${x + 9}`, INK, 3.6); break;
        case "up": s += Oe(x, y, 9.5 * k, 11.5, "#fff", 3) + el(x + 3, y - 5, 4.4, 5, INK); break;
        case "down": s += ln(`M${x - 9 * k},${y - 3} Q${x},${y - 7} ${x + 9 * k},${y - 3}`, INK, 3.6) + el(x + 1, y + 2, 4.8 * k, 5, INK); break;
        default: s += el(x, y, 5.8 * k, 8, INK) + el(x + 1.8, y - 3, 1.8, 2.2, "#fff");
      }
      if (c.f && !["tight", "wide", "up"].includes(M.e)) s += ln(far ? `M${x + 6},${y - 3} l6,-1` : `M${x - 6},${y - 3} l-6,-1`, INK, 2.6);
      const b = far && M.b2 ? M.b2 : M.b, by = y - 17, inn = far ? -10 : 10;
      s += ln(`M${x + inn},${by - b[0]} Q${x},${by - 3 - (b[0] + b[1]) / 2} ${x - inn},${by - b[1]}`, c.old === 2 ? "#a49b92" : INK, c.f ? 4.2 : 5.6);
      if (M.bag) s += ln(`M${x - 7},${y + 13} q7,4 13,0`, dark(c.skin, .4), 2.4);
      if (M.tear) s += p(`M${x},${y + 6} q8,13 0,17 q-8,-4 0,-17Z`, "#8fd0f0", `stroke="#3d86ad" stroke-width="2"`);
    });
    if (c.glasses) s += xs.map(x => el(x, y, 15.5, 15, "#fff", `fill-opacity=".16" stroke="${INK}" stroke-width="3"`)).join("") + ln(`M6.5,${y - 2} q4,-4 9,0 M-24.5,${y - 2} L-44,${y - 4}`, INK, 3);
    return s;
  }
  const FRINGE = {
    low: "M-49,6 C-60,-66 58,-72 49,-10 C42,-30 28,-34 8,-33 C-16,-32 -34,-22 -38,6 Q-44,12 -49,6Z",
    high: "M-49,4 C-58,-64 54,-70 48,-16 C40,-36 22,-42 2,-41 C-20,-40 -35,-26 -39,4 Q-44,9 -49,4Z"
  };
  function hairBack(c) {
    const h = c.hc, blob = a => a.map(e => Oe(e[0], e[1], e[2], e[2], h)).join("") + a.map(e => el(e[0], e[1], e[2] - 1.5, e[2] - 1.5, h)).join("");
    switch (c.hair) {
      case "curly": return blob([[-46, -26, 22], [-30, -48, 22], [0, -56, 22], [30, -48, 20], [-58, 2, 22], [-60, 30, 21], [-48, 54, 19], [48, -26, 16], [54, 0, 14], [54, 26, 14]]) + el(-30, 0, 34, 50, h);
      case "afro": return blob([[-48, -30, 26], [-26, -56, 26], [6, -62, 26], [36, -50, 24], [-60, 0, 24], [-50, 24, 20], [54, -22, 18], [56, 4, 14]]) + el(-10, -20, 52, 46, h);
      case "bun": return Oe(-18, -62, 23, 20, h);
      case "lowbun": return Oe(-54, 26, 21, 20, h);
      case "ponytail": return O("M-40,-24 C-86,-34 -96,18 -78,66 C-70,48 -58,36 -44,16Z", h);
      case "puffs": return Oe(-46, -44, 24, 24, h) + Oe(44, -46, 20, 21, h);
      case "bob": return O("M-46,-26 C-68,-4 -66,38 -58,58 C-42,64 -26,56 -14,46 L34,46 C44,58 56,54 58,42 C62,16 58,-10 46,-24Z", h);
      case "long": return O("M-46,-22 C-66,4 -62,56 -64,80 C-40,92 -20,84 -8,72 L40,60 C58,62 60,10 46,-20Z", h);
      case "braids": return [-60, -48, -36, 48, 58].map((x, i) => ln(`M${x * .82},-10 Q${x * 1.08},30 ${x},${i > 2 ? 74 : 88}`, INK, 17) + ln(`M${x * .82},-10 Q${x * 1.08},30 ${x},${i > 2 ? 74 : 88}`, h, 10) + el(x, i > 2 ? 74 : 88, 6, 6, "#e3b23c")).join("");
    }
    return "";
  }
  function hairFront(c) {
    const h = c.hc;
    switch (c.hair) {
      case "bald": case "recede": return O("M-49,14 C-58,-14 -52,-30 -40,-38 C-36,-20 -36,0 -39,14 Q-44,19 -49,14Z", h) + (c.hair === "recede" ? O("M-40,-38 C-24,-60 24,-62 38,-42 C20,-50 -14,-50 -30,-32Z", h) : ln("M-14,-46 q12,-5 24,-2", light(c.skin, .5), 4, .7));
      case "cap": return O("M-49,8 C-52,-10 -50,-18 -46,-24 L-38,8Z", h) + O("M-50,-20 C-52,-74 46,-76 47,-26 C20,-36 -20,-34 -50,-20Z", c.cap || "#c4513f") + O("M34,-34 Q74,-38 84,-22 Q60,-22 42,-24Z", dark(c.cap || "#c4513f", .25));
      case "boy": return O("M-49,4 C-62,-24 -48,-54 -30,-54 C-18,-72 6,-70 14,-60 C34,-66 56,-44 48,-14 C42,-24 34,-28 26,-28 C18,-36 4,-36 -4,-30 C-18,-34 -32,-22 -38,4 Q-44,9 -49,4Z", h);
      case "curly": return O("M-49,2 C-58,-20 -48,-50 -30,-52 C-18,-66 6,-64 12,-56 C30,-64 52,-44 50,-12 C44,-22 38,-26 30,-26 C24,-36 10,-36 2,-30 C-10,-36 -28,-28 -32,-12 Q-44,-10 -49,2Z", h);
      case "braids": return O(FRINGE.high, h) + ln("M-30,-22 Q-22,-44 -6,-56 M-6,-40 Q0,-50 8,-58 M16,-40 Q22,-48 26,-52", light(h, .3), 2.6);
      case "short": return O(FRINGE.high, h);
      default: return O(FRINGE.low, h) + (c.hair === "bun" || c.hair === "lowbun" || c.hair === "ponytail" ? ln("M-34,-14 Q-20,-44 6,-50", light(h, .22), 3) : "");
    }
  }
  function headOf(c, o) {
    const M = MOODS[o.mood] || MOODS.calm, sk = c.skin;
    let s = hairBack(c);
    s += Oe(-46, 6, 9, 12, sk) + (c.ear ? Oe(-47, 23, 4, 5, c.ear, 2) : "");
    s += O("M-46,-8 C-46,-62 48,-62 48,-8 C50,30 30,52 8,52 C-18,52 -46,30 -46,-8Z", sk);
    if (M.ch) s += el(-16, 15, 10, 7, "#e0503c", `opacity="${M.ch * .55}"`) + el(39, 14, 8, 7, "#e0503c", `opacity="${M.ch * .55}"`);
    if (c.beard) s += O("M-45,6 C-42,16 -30,16 -20,12 Q12,8 34,11 C42,12 46,8 48,2 C50,38 28,60 8,60 C-18,60 -46,40 -45,6Z", c.beard, 3) + el(13, 26, 19, 12, mix(c.beard, sk, .75));
    s += ln("M17,6 q9,8 0,11", dark(sk, .45), 3.6) + eyes(M, c) + mouth(o.talk ? M.t : M.m) + (c.mus ? O("M-6,17 Q6,8 13,14 Q21,8 33,16 Q22,21 13,18 Q4,22 -6,17Z", c.mus, 2) : "");
    if (c.old === 2) s += ln("M-28,2 l-8,-3 M-27,7 l-7,3 M-6,33 q-4,-7 0,-12", dark(sk, .35), 2.4);
    s += hairFront(c);
    if (c.masked) s += ln("M-44,4 L-24,14 M46,2 L42,12", INK, 3) + O("M-26,14 Q12,2 44,12 V32 Q30,50 10,50 Q-14,50 -26,34Z", "#a9d8e6", 3.4) + ln("M-18,22 Q12,14 38,21 M-18,32 Q12,26 38,31", "#6fb0c6", 2.6);
    if (c.cap2) s += O("M-50,-8 C-54,-72 54,-76 50,-14 Q0,-40 -50,-8Z", c.cap2, 3.6);
    if (c.nose) s += ln("M-46,8 Q-10,24 12,18 Q34,20 48,6", "#5fae9e", 4) + ln("M10,16 v6 M18,16 v6", "#5fae9e", 4);
    if (M.sweat) s += p("M-36,-34 q9,14 0,18 q-9,-4 0,-18Z", "#8fd0f0", 'stroke="#3d86ad" stroke-width="2"');
    return s;
  }

  // ---------- Body ----------
  function torso(c, o) {
    const col = c.neck === "coat" ? "#fbfcfb" : c.top, len = 300, up = o.shrug ? -9 : 0, sk = c.skin, v = (a, b, f) => O(`M-17,-8 L${b ? 2 : 0},${a} L19,-8Z`, f || sk, 3.4);
    let s = (c.brace ? O("M-30,-24 Q2,-10 34,-24 V8 Q2,24 -30,8Z", "#f3f5f6") : O("M-15,-26 V4 Q2,16 18,4 V-26Z", dark(sk, .16))) + O(`M-17,-8 C-40,${-2 + up} -62,${2 + up} -66,34 C-70,90 -68,160 -72,${len} H76 C72,160 72,90 68,34 C64,${2 + up} 42,${-2 + up} 19,-8 Q2,10 -17,-8Z`, col);
    switch (c.neck) {
      case "v": s += v(26); break;
      case "shirt": s += O("M-19,-12 L-24,10 L-6,18 L2,4Z", light(col, .3), 3) + O("M21,-12 L26,10 L10,18 L2,4Z", light(col, .3), 3) + ln("M3,18 V280", dark(col, .4), 3) + [40, 72, 104].map(y => el(9, y, 2.6, 2.6, INK)).join(""); break;
      case "suit": case "jacket": s += O("M-17,-8 L2,74 L19,-8 Q2,8 -17,-8Z", "#fbf8f0", 3) + (c.tie ? O("M-4,8 H8 L12,56 L2,70 L-8,56Z", c.tie, 2.6) : "") + O("M-18,-10 L-34,12 L-18,22 L2,80 L-4,40Z", dark(col, .22), 3) + O("M20,-10 L36,12 L20,22 L2,80 L8,40Z", dark(col, .22), 3) + ln("M2,80 V290", INK, 3); break;
      case "coat": s += O("M-17,-8 L2,60 L19,-8 Q2,8 -17,-8Z", c.top, 3) + O("M-18,-10 L-36,14 L-20,24 L2,70 L-6,36Z", "#e9efee", 3) + O("M20,-10 L38,14 L22,24 L2,70 L10,36Z", "#e9efee", 3) + ln("M2,70 V290", INK, 3) + ln("M-22,-2 C-28,34 -20,56 -6,60 M26,-2 C32,30 26,48 24,54", "#4a5a66", 4) + Oe(24, 60, 7, 7, "#c7ced4", 3); break;
      case "gown": s += O("M-19,-10 Q2,22 21,-10 L16,-14 Q2,6 -14,-14Z", "#7fb3c6", 3) + [0, 1, 2, 3, 4].map(r => [-46, -16, 14, 44].map(x => el(x + (r % 2) * 14 - 6, 44 + r * 34, 3.4, 3.4, "#6aa0b5")).join("")).join(""); break;
      case "hoodie": s += O("M-24,-14 Q-40,18 -6,24 L2,12 L12,24 Q44,18 28,-14 Q2,16 -24,-14Z", dark(col, .16), 3) + ln("M-4,26 V56 M12,26 V50", "#fff", 4); break;
      case "cardigan": s += O("M-17,-8 L-12,300 H18 L19,-8 Q2,12 -17,-8Z", c.in || "#fbf4e6", 3) + [60, 100, 140].map(y => el(26, y, 3, 3, INK)).join(""); break;
      case "scrubs": s += v(30) + O("M26,66 h26 v28 h-26Z", dark(col, .12), 3); break;
      default: s += O("M-19,-10 Q2,20 21,-10 L16,-14 Q2,6 -14,-14Z", dark(col, .2), 3);
    }
    return s;
  }
  // A blanket around the shoulders
  const drape = c => c.wrap ? O("M-20,-10 C-66,-2 -86,24 -88,84 L-90,300 H-18 C-20,180 -18,70 2,24Z", c.wrap) + O("M22,-10 C68,-2 88,24 90,84 L92,300 H26 C28,180 26,70 2,24Z", c.wrap) + ln("M-74,60 V290 M-46,60 V290 M50,70 V290 M74,60 V290", dark(c.wrap, .16), 4) : "";

  // ---------- Hands. Origin: the wrist; the hand points to +x. ----------
  function handOf(type, sk, flip) {
    const th = flip ? -1 : 1, F = (a, r0, r1, w) => { const c = Math.cos(a * .01745), s = Math.sin(a * .01745); return [`M${r1_(c * r0)},${r1_(s * r0)} L${r1_(c * r1)},${r1_(s * r1)}`, w]; };
    const put = (fs, palm) => fs.map(f => ln(f[0], INK, f[1] + 7)).join("") + palm[0] + fs.map(f => ln(f[0], sk, f[1])).join("") + palm[1];
    const pal = (x, y, rx, ry) => [Oe(x, y, rx, ry, sk, 7), el(x, y, rx, ry, sk)];
    if (type === "open") return put([F(-30, 14, 34, 8), F(-10, 14, 39, 8), F(10, 14, 38, 8), F(29, 14, 33, 8), [`M8,${10 * th} L14,${26 * th}`, 8]], pal(13, 0, 13, 14));
    if (type === "point") return put([F(-4, 14, 44, 8), [`M10,${8 * th} L22,${15 * th}`, 8]], pal(12, 0, 13, 13)) + ln("M12,3 q8,1 10,5", INK, 2.4);
    if (type === "flat") return put([F(-17, 14, 34, 9), F(0, 14, 39, 9), F(17, 14, 34, 9), [`M8,${-10 * th} L12,${-25 * th}`, 8]], pal(12, 0, 13, 13));
    if (type === "palm") return O("M-4,-11 C8,-14 14,-13 20,-12 L38,-9 Q44,-6 40,-2 Q46,1 41,6 Q42,11 35,11 L14,13 Q2,13 -4,11Z", sk, 3.6) + O(`M6,${-10 * th} Q12,${-27 * th} 20,${-24 * th} Q24,${-20 * th} 18,${-9 * th}`, sk, 3.6) + ln("M24,-3 L40,-2 M24,4 L40,5", INK, 2.4);
    return pal(12, 0, 14, 14).join("") + ln(`M9,${-6 * th} q9,${-1 * th} 13,${5 * th}`, INK, 3);
  }
  const r1_ = v => Math.round(v * 10) / 10;
  // front / back: the arm on the side of the partner / the other arm.  [hand x, hand y, hand, angle of the hand or null, elbow: 1 out / -1 in]
  const REST = [80, 156, "fist", 90, 1], RESTB = [-80, 156, "fist", 90, 1];
  const GEST = {
    rest: {}, wave: { f: [96, -62, "open", -78, 1] }, joy: { f: [98, -74, "open", -66, 1], b: [-98, -74, "open", -114, 1] }, point: { f: [116, 10, "point", -6, 1] }, back: { b: [-116, 10, "point", 186, 1] },
    up: { f: [80, -34, "point", -84, 1] }, self: { f: [30, 48, "palm", 200, 1] }, thanks: { f: [30, 46, "palm", 200, 1], bow: 1 }, both: { f: [30, 46, "palm", 200, 1], b: [-30, 70, "palm", -18, 1] },
    tell: { f: [104, 56, "flat", -14, 1] }, open: { f: [104, 48, "flat", -18, 1], b: [-104, 48, "flat", 198, 1, 1] }, shrug: { f: [106, 22, "flat", -24, 1], b: [-106, 22, "flat", 204, 1, 1], shrug: 1 },
    chin: { f: [32, 4, "fist", -104, 1] }, hips: { f: [66, 104, "fist", 160, 1], b: [-66, 104, "fist", 20, 1] }, cross: { cross: 1 },
    phone: { b: [-74, -26, "fist", -84, 1], item: "phone" }, head: { f: [58, -72, "palm", -150, 1], tilt: 7 }, cheeks: { f: [66, -14, "open", -112, 1], b: [-60, -14, "open", -68, 1] }, cough: { f: [38, -20, "fist", -150, 1], tilt: 8 },
    choke: { f: [30, 6, "palm", -150, 1], b: [-24, 8, "palm", -30, 1] }, mouth: { f: [46, -22, "palm", -166, 1] }, eyes: { f: [44, -44, "fist", -146, 1], tilt: 8 }, belly: { f: [34, 112, "palm", 180, 1], b: [-34, 122, "palm", 0, 1] }, clap: { f: [44, 34, "palm", -110, 1], b: [6, 38, "palm", -62, 1] },
    pray: { f: [22, 40, "palm", -98, 1], b: [2, 40, "palm", -82, 1] }, stop: { f: [110, 4, "open", -84, 1] }, give: { f: [112, 40, "flat", -6, 1], hold: 1 }, hold: { f: [66, 66, "fist", -40, 1], hold: 1 }, lift: { f: [92, -24, "fist", -70, 1], hold: 1 },
    drink: { f: [44, -20, "fist", -130, 1], sip: 1 }, book: { f: [74, 92, "fist", 200, 1], b: [-26, 92, "fist", -20, 1], two: 1 }, carry: { f: [74, 98, "palm", 176, 1], b: [-56, 102, "palm", 4, 1], two: 1 },
    write: { f: [70, 124, "fist", 30, 1], item: "pen", hold: 1 }, reach: { f: [118, 46, "flat", 4, 1] }, touch: { f: [120, 24, "flat", 2, 1] }, dance: { f: [72, 70, "fist", 150, 1], b: [-72, 70, "fist", 30, 1], tilt: 9, up: 1 },
    sing: { f: [58, 84, "fist", 150, 1], b: [-66, 20, "fist", -60, 1] }, bent: { f: [58, 96, "fist", 170, 1], b: [-58, 96, "fist", 10, 1], tilt: 14, bow: 1 }, turn: { b: [-104, 60, "flat", 190, 1, 1] }
  };
  function limb(c, side, a, up) {
    const S = [side * 52 + 2, 22 + (up || 0)]; let [hx, hy, type, ang] = a, dx = hx - S[0], dy = hy - S[1], D = Math.hypot(dx, dy);
    const near = D < 96, L1 = near ? 52 + D * .14 : 72, L2 = near ? 46 + D * .14 : 66; // a hand close to the body: the arm comes towards us, so it looks shorter
    if (D > L1 + L2 - 2) { const k = (L1 + L2 - 2) / D; dx *= k; dy *= k; D = L1 + L2 - 2; } if (D < 24) D = 24;
    const H_ = [S[0] + dx, S[1] + dy], q = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + D * D - L2 * L2) / (2 * L1 * D)))), base = Math.atan2(dy, dx), e = [1, -1].map(k => [S[0] + Math.cos(base + k * q) * L1, S[1] + Math.sin(base + k * q) * L1]);
    // the elbow points down and away from the body
    const score = z => side * z[0] + z[1] * .9, E = score(e[0]) > score(e[1]) ? e[0] : e[1];
    const d = `M${r1(S[0])},${r1(S[1])} L${r1(E[0])},${r1(E[1])} L${r1(H_[0])},${r1(H_[1])}`, col = c.neck === "coat" ? "#fbfcfb" : c.top;
    const fa = Math.atan2(H_[1] - E[1], H_[0] - E[0]) * 57.2958, A_ = ang == null ? fa : ang;
    return { back: ln(d, INK, 38), front: ln(d, col, 30), cuff: at(H_[0], H_[1], 1, ln("M-3,-12 V12", INK, 3.4), fa), h: H_, hand: at(H_[0], H_[1], 1, handOf(type, c.skin, a[5] ? side > 0 : side < 0), A_) };
  }
  // What a hand holds. Origin: the middle of the fist.
  const ITEMS = {};
  const heldItem = (k, d, col) => { const f = ITEMS[k]; return f ? (d < 0 ? at(0, 0, [-1, 1], f(col)) : f(col)) : ""; };
  function armsOf(c, o) {
    const G = GEST[o.g] || GEST.rest, up = G.shrug ? -9 : 0, item = o.item || G.item;
    if (G.cross) { const col = c.neck === "coat" ? "#fbfcfb" : c.top, a = "M54,22 L72,78 L-24,72", b = "M-50,22 L-68,82 L28,62"; return ln(b, INK, 38) + ln(b, col, 30) + ln(a, INK, 38) + ln(a, col, 30) + at(-24, 72, 1, handOf("fist", c.skin), 184); }
    const fa = limb(c, 1, G.f || REST, up), ba = limb(c, -1, G.b || RESTB, up), draw = l => l.back + l.front + l.cuff + l.hand, d = o.d || 1;
    let s = "";
    if (item === "phone" && G === GEST.phone) return draw(fa) + at(ba.h[0] + 5, ba.h[1] - 18, 1.15, heldItem("phone", d), 8) + draw(ba);
    if (item && G.two) return ba.back + ba.front + ba.cuff + fa.back + fa.front + fa.cuff + at(24, 84, 1, heldItem(item, d)) + ba.hand + fa.hand;
    const holds = item && G.f, bk = G.b ? "" : "";
    s = draw(ba) + bk;
    if (holds) { const flat = (G.f[2] === "flat"), ix = fa.h[0] + (G.sip ? -8 : flat ? 20 : 8), iy = fa.h[1] + (G.sip ? -14 : flat ? -14 : -8); return s + fa.back + fa.front + fa.cuff + (flat ? at(ix, iy, 1, heldItem(item, d)) + fa.hand : at(ix, iy, 1, heldItem(item, d)) + fa.hand); }
    return s + draw(fa);
  }
  const who = (name, o) => Object.assign({}, CAST[name] || Object.values(CAST)[0], o.as || {});
  function person(name, o) {
    const c = who(name, o), G = GEST[o.g] || GEST.rest, k = c.kid ? .8 : 1, d = o.d || (o.look < 0 ? -1 : 1), s = (o.s || 1) * k, oo = Object.assign({}, o, { d });
    const tilt = (o.tilt || 0) + (G.tilt || 0) + (G.bow ? 7 : 0) + ({ sorry: 6, sad: 6, cry: 8, shy: 7, ill: 5, tired: 6, sleep: 12, think: -5, doubt: -4, laugh: -5, proud: -5, ask: 4 }[o.mood] || 0), lean = G.up ? 4 : 0;
    const head = at(0, -60 + (G.shrug ? 5 : 0), c.kid ? 1.12 : 1, headOf(c, oo), tilt), front = ["head", "cough", "mouth", "eyes", "cheeks", "drink", "chin"].includes(o.g);
    if (o.only === "arms") return at(o.x, o.y, [s * d, s], armsOf(c, oo));
    return at(o.x, o.y + (c.kid ? 40 * (o.s || 1) : 0), [s * d, s], torso(c, { shrug: G.shrug }) + (front ? drape(c) + head + armsOf(c, oo) : armsOf(c, oo) + drape(c) + head), lean * d);
  }
  const hand = (type, skin) => at(-12, 0, 1, handOf(type === "point" ? "point" : type === "fist" ? "fist" : "flat", skin || "#80502f"));

  // ---------- Pictures ----------
  const all = {};
  const add = (key, alt, draw, box) => { all[key] = { alt, draw, box: box || [W, H] }; };
  let shown = 0;
  function svg(key) {
    const x = all[key]; if (!x) return ""; defs = []; n = 0; seed = 1;
    const inner = x.draw(), pre = "a" + (++shown) + "-";
    return (`<svg xmlns="http://www.w3.org/2000/svg" class="scene-pic" viewBox="0 0 ${x.box[0]} ${x.box[1]}" role="img" aria-label="${x.alt.replace(/"/g, "&quot;")}"><defs>${defs.join("")}</defs>${inner}</svg>`).replace(/~(\d+)/g, pre + "$1");
  }
  const inner = key => all[key] ? all[key].draw() : ""; // the drawing alone, to use inside another
  function get(key) { const d = document.createElement("div"); d.innerHTML = svg(key); return d.firstChild || document.createTextNode(""); }
  root.Art = { W, H, CAST, MOODS, GEST, ITEMS, INK, O, Oe, mix, dark, light, lin, rad, clip, p, ln, el, rc, at, soft, rnd, r1, hand, person, reseed: v => { seed = v || 1; } };
  root.Scenes = { add, svg, get, inner, has: k => !!all[k], box: k => all[k].box, ids: () => Object.keys(all), alt: k => (all[k] || {}).alt, setAlt: (k, alt) => { if (all[k]) all[k].alt = alt; } };
})(typeof window === "undefined" ? globalThis : window);
