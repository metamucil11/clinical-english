/* The role-play, and the small self-rating buttons. A role-play returns { el, mode, check() }. */
(function (root) {
  "use strict";
  const { el, clear, append, rich, am, button } = root.UI;

  function header(item) { return el("div.task-head", item.prompt ? el("p.prompt", rich(item.prompt)) : null, root.UI.reviewMark(item)); }
  function feedback(ok, text, extra) {
    return el("div.feedback." + (ok ? "ok" : "bad"), el("b", ok ? "Correcto" : "No del todo"), text ? el("span", " · ", text) : null, extra ? el("div.explain", extra) : null);
  }
  const R = {};

  // Self-rating widget
  function selfRate(id, onRate) {
    const opts = [["got", "Sí, ya"], ["partly", "Más o menos"], ["notyet", "Todavía no"]];
    const cur = root.Store.rating(id);
    const btns = opts.map(([v, l]) => el("button.btn.rate." + v + (cur === v ? ".selected" : ""), { type: "button", onclick: () => { root.Store.rating(id, v); btns.forEach(b => b.classList.remove("selected")); btns[opts.findIndex(o => o[0] === v)].classList.add("selected"); if (onRate) onRate(v); } }, l));
    return el("div.self-rate", el("span.muted", "¿Cómo le va con esto? "), btns);
  }

  // Role-play: the app plays the partner.
  R.rolePlay = function (item) {
    const log = el("div.dialogue.roleplay");
    // The other person, turn by turn: item.pics = { node: picture }
    const stage = item.pics ? el("div.scene-stage") : null;
    const look = n => { const id = (item.pics || {})[Object.keys(item.nodes).find(k => item.nodes[k] === n)]; if (id && root.Scenes.has(id)) stage.replaceChildren(root.Scenes.get(id)); };
    const choices = el("div.options");
    let node = item.nodes[item.start || "start"];
    let ended = false;
    const voice = () => root.Voice && root.Voice.ready() && !root.Voice.failed();
    // speak mode: their English is hidden behind a button, and every line is heard.
    function say(speaker, text, en, mine, then) {
      const enEl = en ? el("span.en.muted", { hidden: !!item.speak && !mine }, " " + en) : null;
      log.appendChild(el("div.line" + (mine ? ".mine" : ""), el("span.speaker", speaker + ":"), el("span.text", am(text)), enEl, enEl && enEl.hidden ? button("Español", e => { enEl.hidden = !enEl.hidden; }, "small secondary nosay entoggle") : null));
      log.scrollTop = log.scrollHeight;
      if (item.speak && voice()) root.Voice.say(text, { speaker: mine ? "You" : speaker, onend: () => { if (then) setTimeout(then, 250); } }); else if (then) then();
    }
    function show(n) {
      clear(choices); look(n);
      if (n.partner) say(item.partnerName || "Partner", n.partner, n.partnerEn);
      if (!n.end) {
        choices.appendChild(el("p.small.muted", "Elija lo que quiere decir. Dígalo primero en inglés, en voz alta, y luego tóquelo para ver y oír un modelo."));
        (n.choices || []).forEach(c => choices.appendChild(el("button.option", { type: "button", onclick: () => { clear(choices); say(item.meName || "You", c.text, c.en, true, () => show(item.nodes[c.next])); } }, c.en)));
        return;
      }
      { ended = true; choices.appendChild(el("p.muted", "Fin de la conversación. ", n.note || "")); }
    }
    show(node);
    const box = el("div.task", header(item), stage, log, choices, button("Empezar de nuevo", () => { clear(log); ended = false; show(item.nodes[item.start || "start"]); }, "small secondary"));
    return { el: box, mode: "self", check() { if (!ended) return { pending: true, msg: "Termine primero la conversación." }; return { correct: true, self: true }; } };
  };

  function render(item, ctx) {
    const fn = R[item.type];
    if (!fn) return { el: el("div.task", el("p.bad", "Tipo de ejercicio desconocido: " + item.type)), mode: "info", check() { return { correct: true, info: true }; } };
    return fn(item, ctx || {});
  }

  root.Exercises = { render, selfRate, feedback, types: Object.keys(R) };
})(window);
