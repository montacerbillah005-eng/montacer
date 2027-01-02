/* Moon Q mascot. Add after app.js in index.html: <script src="js/mascot.js"></script> */
(function () {
  "use strict";
  // Welcome messages shown when a student enters the site
  const HELLO = ["أهلا! واش نراجعو اليوم؟ 📚", "مرحبا بيك في Moon Q 🌙"];

  // The doctor, drawn with soft shading. pose: idle | happy | oops
  const LINE = "#3a2430";
  const DEFS = `<defs>
  <radialGradient id="mqSkin" cx=".38" cy=".32" r=".78"><stop offset="0" stop-color="#ffe0bd"/><stop offset=".62" stop-color="#f2b98a"/><stop offset="1" stop-color="#c9825a"/></radialGradient>
  <radialGradient id="mqHair" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="#7a4a32"/><stop offset=".5" stop-color="#43241a"/><stop offset="1" stop-color="#1f100c"/></radialGradient>
  <linearGradient id="mqCoat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3cfe0"/><stop offset=".3" stop-color="#ffffff"/><stop offset=".68" stop-color="#f1f5fb"/><stop offset="1" stop-color="#aebbd0"/></linearGradient>
  <linearGradient id="mqShirt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fd0ff"/><stop offset="1" stop-color="#2475b8"/></linearGradient>
  <linearGradient id="mqTie" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2cc4ae"/><stop offset="1" stop-color="#0f6f66"/></linearGradient>
  <radialGradient id="mqIris" cx=".5" cy=".65" r=".7"><stop offset="0" stop-color="#b9763f"/><stop offset=".7" stop-color="#5a3119"/><stop offset="1" stop-color="#24120a"/></radialGradient>
  <radialGradient id="mqMetal" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#b9c6d8"/><stop offset="1" stop-color="#55637a"/></radialGradient>
  </defs>`;
  const ol = (d, fill, w = 3.5) => `<path d="${d}" fill="${fill}" stroke="${LINE}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const limb = (d) => `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="37" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#dfe6f1" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>`;
  const fist = (x, y, thumb) => (thumb ? ol(`M${x - 8} ${y - 10}q-3-30 9-30q11 2 7 30Z`, "url(#mqSkin)") : "") + `<circle cx="${x}" cy="${y}" r="19" fill="url(#mqSkin)" stroke="${LINE}" stroke-width="3.5"/><path d="M${x - 9} ${y - 4}h15M${x - 9} ${y + 6}h15" stroke="#b97252" stroke-width="3" stroke-linecap="round"/>`;

  function doctor(pose, mouth, blink, lookX, lookY) {
    const happy = pose === "happy", oops = pose === "oops";
    let s = DEFS;
    // coat, shirt, tie
    s += ol("M-92 190Q-96 92 -44 74L0 88L44 74Q96 92 92 190Z", "url(#mqCoat)");
    s += ol("M-34 76L0 150L34 76Q0 64 -34 76Z", "url(#mqShirt)");
    s += ol("M-9 88H9L6 101L14 140L0 158L-14 140L-6 101Z", "url(#mqTie)", 3);
    s += ol("M-44 74L-12 150L-34 138L-56 106L-42 100L-56 86Z", "#fff", 3) + ol("M44 74L12 150L34 138L56 106L42 100L56 86Z", "#eef2f9", 3);
    s += `<path d="M0 158V190" stroke="#9fadc4" stroke-width="3"/><circle cx="11" cy="172" r="4" fill="url(#mqMetal)"/>`;
    // stethoscope
    s += `<path d="M-40 70Q-72 130 -46 158Q-30 174 -26 150M40 70Q62 110 52 142" fill="none" stroke="#26344d" stroke-width="9" stroke-linecap="round"/><circle cx="52" cy="152" r="15" fill="url(#mqMetal)" stroke="${LINE}" stroke-width="3"/><circle cx="52" cy="152" r="6" fill="#8795ac"/>`;
    s += `<rect x="-76" y="118" width="26" height="30" rx="5" fill="#f2c94c" stroke="${LINE}" stroke-width="3"/><path d="M-60 125a9 9 0 1 0 2 16a12 12 0 0 1-2-16Z" fill="#1b2130"/>`;
    // neck and head
    s += ol("M-19 40V78Q0 92 19 78V40Z", "#dd9b71");
    const head = (inner) => `<g transform="rotate(${oops ? -6 : happy ? 4 : lookX * 2} 0 70)">${inner}</g>`;
    let h = "";
    h += ol("M-68 -14q-27-8-22 16q4 23 27 17Z", "url(#mqSkin)") + ol("M68 -14q27-8 22 16q-4 23-27 17Z", "url(#mqSkin)");
    h += ol("M-72 -30C-74 -100 74 -100 72 -30C74 34 38 68 0 68C-38 68 -74 34 -72 -30Z", "url(#mqSkin)", 4);
    h += ol("M-76 -24C-96 -92 -46 -128 -4 -116C14 -142 58 -128 58 -108C88 -98 88 -56 74 -22Q70 -56 54 -66Q30 -52 -2 -68Q-24 -50 -58 -60Q-70 -48 -76 -24Z", "url(#mqHair)", 4);
    h += `<path d="M-52 -92Q-24 -116 6 -104M16 -118Q40 -118 52 -100" stroke="#b07a55" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
    // eyes
    for (const x of [-29, 29]) {
      if (happy) h += `<path d="M${x - 17} -8Q${x} -32 ${x + 17} -8" stroke="${LINE}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      else if (blink) h += `<path d="M${x - 16} -12Q${x} -4 ${x + 16} -12" stroke="${LINE}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      else {
        const px = x + lookX * 5, py = -13 + lookY * 5, r = oops ? 9 : 12.5;
        h += `<ellipse cx="${x}" cy="-14" rx="19" ry="${oops ? 23 : 21}" fill="#fff" stroke="${LINE}" stroke-width="3"/><circle cx="${px}" cy="${py}" r="${r}" fill="url(#mqIris)"/><circle cx="${px}" cy="${py}" r="${r * .45}" fill="#120805"/><circle cx="${px + 4}" cy="${py - 5}" r="4" fill="#fff"/><circle cx="${px - 4}" cy="${py + 5}" r="1.8" fill="#fff"/><path d="M${x - 19} -20Q${x} -44 ${x + 19} -20" stroke="${LINE}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      }
    }
    const brow = oops ? "M-48 -38Q-34 -50 -12 -52M48 -38Q34 -50 12 -52" : happy ? "M-48 -46Q-30 -60 -12 -46M48 -46Q30 -60 12 -46" : "M-48 -44Q-30 -54 -12 -44M48 -44Q30 -54 12 -44";
    h += `<path d="${brow}" stroke="#3b2017" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    h += `<path d="M-3 -4Q13 17 -5 19" stroke="#b97252" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-2" cy="8" r="3.5" fill="#fff" opacity=".55"/>`;
    h += `<ellipse cx="-46" cy="18" rx="14" ry="8" fill="#ee7f72" opacity=".38"/><ellipse cx="46" cy="18" rx="14" ry="8" fill="#ee7f72" opacity=".38"/>`;
    if (happy) h += ol("M-31 27Q0 34 31 27Q24 60 0 60Q-24 60 -31 27Z", "#6d1f2c") + `<path d="M-25 31Q0 37 25 31L22 39Q0 44 -22 39Z" fill="#fff"/><path d="M-13 55Q0 44 13 55Q0 61 -13 55Z" fill="#ee7f72"/>`;
    else if (oops) h += ol("M-19 47Q-10 31 0 35Q11 31 19 47Q0 40 -19 47Z", "#6d1f2c");
    else if (mouth) h += ol("M-18 31Q0 35 18 31Q15 52 0 52Q-15 52 -18 31Z", "#6d1f2c");
    else h += `<path d="M-24 32Q0 52 24 32" stroke="${LINE}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M22 29l6 6" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>`;
    if (oops) h += ol("M80 -74q-15 22 0 28q17-3 0-28Z", "#8fd8ff", 3);
    s += head(h);
    // arms
    if (happy) s += limb("M-68 112Q-108 118 -96 62") + fist(-96, 48, true) + limb("M68 112Q108 118 96 62") + fist(96, 48, true);
    else if (oops) s += limb("M-68 112Q-96 148 -88 184") + limb("M68 112Q126 96 72 -44") + fist(66, -52);
    else s += limb("M-68 112Q-96 148 -88 184") + limb("M68 112Q96 148 88 184");
    if (happy) s += [[-100, -60, 14], [102, -72, 11], [-84, -112, 8]].map(([x, y, r]) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="#f2c94c" stroke="${LINE}" stroke-width="2"/>`).join("");
    return s;
  }

  // All sounds are generated in the browser (no audio files)
  function synth(ctx, name, at) {
    const tone = (f, start, dur, type = "sine", vol = 0.2, end) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = at + start;
      o.type = type;
      o.frequency.setValueAtTime(f, t);
      if (end) o.frequency.exponentialRampToValueAtTime(end, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    };
    if (name === "right") [659, 831, 988, 1319].forEach((f, i) => { tone(f, i * 0.09, 0.32, "triangle", 0.22); tone(f * 2, i * 0.09, 0.2, "sine", 0.05); });
    else if (name === "wrong") { tone(330, 0, 0.22, "sawtooth", 0.09, 300); tone(277, 0.24, 0.22, "sawtooth", 0.09, 250); tone(233, 0.48, 0.55, "sawtooth", 0.1, 150); }
    else if (name === "select") tone(520, 0, 0.09, "sine", 0.18, 880);
    else if (name === "move") tone(260, 0, 0.2, "sine", 0.14, 720);
    else if (name === "tap") tone(420, 0, 0.07, "triangle", 0.13, 300);
    else if (name === "hello") { tone(523, 0, 0.16, "triangle", 0.18, 784); tone(784, 0.18, 0.24, "triangle", 0.18, 1047); }
    else if (name === "series") [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.11, i === 5 ? 0.6 : 0.16, "square", 0.07));
  }

  const css = `
  .mq-mascot{position:fixed;left:4px;bottom:calc(80px + env(safe-area-inset-bottom));z-index:55;display:flex;flex-direction:column;align-items:flex-start;pointer-events:none}
  body.auth-locked .mq-mascot{display:none}
  .mq-mascot button{pointer-events:auto;cursor:pointer;border:0;font-family:inherit}
  .mq-mascot-say{max-width:220px;margin-bottom:6px;padding:9px 13px;border:2px solid #2a2040;border-radius:16px 16px 16px 4px;background:#f5eedc;color:#2a2040;font-weight:700;font-size:14px;line-height:1.6;box-shadow:3px 3px 0 #f2c94c;visibility:hidden;opacity:0;transform:translateY(8px) scale(.9);transition:.25s}
  .mq-mascot-say.on{visibility:visible;opacity:1;transform:none}
  .mq-mascot-row{position:relative}
  .mq-mascot-body{width:68px;height:90px;padding:0;background:none;display:block}
  .mq-mascot-body svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 5px 6px rgba(0,0,0,.45));animation:mq-float 3s ease-in-out infinite}
  .mq-mascot-body.jump svg{animation:mq-jump .6s ease 2}
  .mq-mascot-body.shake svg{animation:mq-shake .5s ease 2}
  .mq-mascot-body.nod svg{animation:mq-nod .35s ease}
  .mq-mascot .mq-mascot-mini{position:absolute;z-index:2;right:-18px;width:26px;height:26px;border-radius:50%;background:#2a2040;color:#f5eedc;font-size:13px;line-height:26px;padding:0}
  .mq-mascot-x{top:2px}
  .mq-mascot-snd{top:32px}
  .mq-mascot.mini .mq-mascot-say,.mq-mascot.mini .mq-mascot-mini{display:none}
  .mq-mascot.mini .mq-mascot-body{width:42px;height:56px;opacity:.75}
  @keyframes mq-float{50%{transform:translateY(-5px)}}
  @keyframes mq-jump{40%{transform:translateY(-20px) scale(1.06)}}
  @keyframes mq-shake{25%{transform:translateX(-6px) rotate(-5deg)}75%{transform:translateX(6px) rotate(5deg)}}
  @keyframes mq-nod{50%{transform:translateY(5px) scale(1.05,.95)}}
  @media (min-width:900px){.mq-mascot{left:24px;bottom:24px}.mq-mascot-body{width:112px;height:150px}}
  @media (prefers-reduced-motion:reduce){.mq-mascot svg{animation:none!important}}
  @media print{.mq-mascot{display:none}}`;

  const load = (key) => { try { return localStorage.getItem(key) === "1"; } catch (e) { return false; } };
  const save = (key, on) => { try { localStorage.setItem(key, on ? "1" : "0"); } catch (e) {} };

  function start() {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    const root = document.createElement("div");
    root.className = "mq-mascot";
    root.innerHTML = '<div class="mq-mascot-say" dir="rtl" role="status"></div><div class="mq-mascot-row"><button type="button" class="mq-mascot-mini mq-mascot-x" aria-label="Masquer">×</button><button type="button" class="mq-mascot-mini mq-mascot-snd"></button><button type="button" class="mq-mascot-body" aria-label="Moon Q"></button></div>';
    document.body.appendChild(root);

    const say = root.querySelector(".mq-mascot-say");
    const body = root.querySelector(".mq-mascot-body");
    const snd = root.querySelector(".mq-mascot-snd");
    let pose = "idle", blink = false, lookX = 0, lookY = 0, muted = load("mq_mascot_muted"), ctx, poseTimer, lookTimer, animTimer;

    const draw = () => { body.innerHTML = `<svg viewBox="-125 -145 250 335" aria-hidden="true">${doctor(pose, 0, blink, lookX, lookY)}</svg>`; };

    // Browsers only allow sound after the student has touched the page
    function play(name) {
      if (muted || root.classList.contains("mini")) return;
      try {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === "suspended") ctx.resume();
        synth(ctx, name, ctx.currentTime + 0.01);
      } catch (e) {}
    }

    function animate(name) {
      clearTimeout(animTimer);
      body.classList.remove("jump", "shake", "nod"); void body.offsetWidth; body.classList.add(name);
      animTimer = setTimeout(() => body.classList.remove(name), 1300);
    }

    function react(next, sound, move) {
      clearTimeout(poseTimer);
      pose = next; draw(); play(sound); animate(move);
      poseTimer = setTimeout(() => { pose = "idle"; draw(); }, 2600);
    }

    function greet() {
      say.textContent = HELLO[Math.floor(Math.random() * HELLO.length)];
      say.classList.add("on");
      react("happy", "hello", "jump");
      setTimeout(() => say.classList.remove("on"), 4500);
    }

    const label = () => { snd.textContent = muted ? "🔇" : "🔊"; snd.setAttribute("aria-label", muted ? "Activer le son" : "Couper le son"); };
    snd.addEventListener("click", () => { muted = !muted; save("mq_mascot_muted", muted); label(); play("select"); });
    root.querySelector(".mq-mascot-x").addEventListener("click", () => {
      root.classList.add("mini"); say.classList.remove("on"); save("mq_mascot_mini", true);
    });
    body.addEventListener("click", () => {
      if (root.classList.contains("mini")) { root.classList.remove("mini"); save("mq_mascot_mini", false); }
      react("happy", "hello", "jump");
    });

    // Follow the student's movements: look where they tap, with a small sound
    document.addEventListener("click", (event) => {
      if (root.contains(event.target) || document.body.classList.contains("auth-locked")) return;
      const el = event.target.closest?.("button, a, label, input, select, summary, [onclick]");
      if (!el) return;
      const box = body.getBoundingClientRect();
      lookX = Math.max(-1, Math.min(1, (event.clientX - box.left) / 150));
      lookY = Math.max(-1, Math.min(1, (event.clientY - box.top) / 250));
      draw();
      clearTimeout(lookTimer);
      lookTimer = setTimeout(() => { lookX = lookY = 0; draw(); }, 1200);
      const action = el.getAttribute("onclick") || "";
      if (/correctOneQuestion|correctQcmSeries/.test(action)) return;
      if (el.matches("input[type=checkbox], input[type=radio]") || el.querySelector?.("input[type=checkbox], input[type=radio]") || /toggle|select.*Option/i.test(action)) { play("select"); animate("nod"); }
      else if (/navigateTo|openModule|switchModuleSection|changeQcmPage|selectYear/i.test(action) || el.closest("nav")) { play("move"); animate("nod"); }
      else play("tap");
    }, true);

    // Correct answer / mistake
    const one = window.correctOneQuestion;
    if (typeof one === "function") {
      window.correctOneQuestion = function (id) {
        const done = Boolean(window.state?.correctedQ?.[id]);
        one.apply(this, arguments);
        const s = window.state;
        if (done || !s?.correctedQ?.[id]) return;
        const q = (window.getFlattenedQuestions?.(s.selectedModule) || []).find((item) => String(item.id) === String(id));
        if (!q?.answers?.length) return;
        if (s.mistakes?.[q.id]) react("oops", "wrong", "shake");
        else react("happy", "right", "jump");
      };
    }
    const all = window.correctQcmSeries;
    if (typeof all === "function") {
      window.correctQcmSeries = function () { all.apply(this, arguments); react("happy", "series", "jump"); };
    }

    if (load("mq_mascot_mini")) root.classList.add("mini");
    label();
    draw();
    setInterval(() => { blink = true; draw(); setTimeout(() => { blink = false; draw(); }, 130); }, 3200);

    // Welcome the student once the site is unlocked
    const enter = () => {
      if (document.body.classList.contains("auth-locked")) return false;
      setTimeout(greet, 900);
      return true;
    };
    if (!enter()) {
      const watch = new MutationObserver(() => { if (enter()) watch.disconnect(); });
      watch.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
