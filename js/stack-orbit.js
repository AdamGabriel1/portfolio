// Anel de painéis na seção Stack: cada painel é cortado em tiras sobre um cilindro,
// então a superfície curva. Gira devagar; sem JS ou com reduced-motion fica parado.
(() => {
  const wrap = document.getElementById("stack-orbit");
  if (!wrap) return;
  const spin = wrap.querySelector(".so-spin");
  const orb = wrap.querySelector(".so-orb");
  const R = 300;               // raio do cilindro (px) no palco de 640px
  const MAX_STEP = 3.4;        // ângulo máximo por tira (graus); menor = curva mais suave
  const SPEED = 360 / 46;      // graus por segundo (uma volta a cada 46 s)
  const RAD = Math.PI / 180;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SCALE_W = 640, SCALE_H = 420;

  // Escala o palco de 640px para a largura da seção.
  new ResizeObserver(([entry]) => {
    const s = Math.min(1, entry.contentRect.width / SCALE_W);
    wrap.style.setProperty("--so-s", s);
    wrap.style.height = SCALE_H * s + "px";
  }).observe(wrap);

  // [ângulo, arco, y, altura, tipo, extra]
  // tipo: 'card' (vidro com ícone, título e texto), 'tile' (cor; extra = t-m|t-n|t-h),
  //       'drk' (gradiente escuro), 'glass' (vidro liso)
  const PANELS = [
    [-18.1, 33.5, -34.3, 84.2, "card", { icon: "so-ic-g", title: "NixOS", text: "Infra declarativa" }],
    [-4.9, 29.2, 102, 74.5, "card", { icon: "so-ic-p", title: "Python", text: "Apps e parsers" }],
    [47.3, 38.9, 43.6, 74.1, "card", { icon: "so-ic-o", title: "Rust", text: "Ferramentas de terminal" }],
    [-41.5, 29.6, 86.4, 89.7, "tile", "so-t-m"],
    [44.3, 29, 157.6, 75.6, "tile", "so-t-n"],
    [-103.8, 34, -30, 92, "card", { icon: "so-ic-b", title: "TypeScript", text: "Front e back" }],
    [112.6, 20.8, -22, 90, "drk"],
    [-105.2, 21, 90.9, 73, "tile", "so-t-h"],
    [-127.3, 16, 72.5, 78, "glass"],
    [115.5, 30, 120, 70, "card", { icon: "so-ic-k", title: "Go", text: "Serviços web" }],
    [150, 34, -30, 92, "card", { icon: "so-ic-t", title: "Bash", text: "Scripts de automação" }],
    [178, 26, 70, 84, "tile", "so-t-m"],
    [-150, 22, -25, 100, "glass"],
    [-175, 18, 150, 50, "glass"],
  ];

  // Círculo suave sob o anel, por onde os painéis orbitam.
  const path = document.createElement("div");
  path.className = "so-path";
  Object.assign(path.style, {
    width: 2 * (R + 3) + "px", height: 2 * (R + 3) + "px",
    left: -(R + 3) + "px", top: -(R + 3) + "px",
    transform: "translateY(-45px) rotateX(90deg)",
  });
  orb.insertBefore(path, spin);

  // Conteúdo de um painel na largura W; é clonado em cada tira.
  function makeContent(kind, extra, W, H) {
    const el = document.createElement("div");
    if (kind === "card") {
      el.className = "so-pn so-glass";
      const ct = document.createElement("div");
      ct.className = "so-ct";
      const icon = document.createElement("i");
      icon.className = "so-icon " + extra.icon;
      const title = document.createElement("b");
      title.className = "so-title";
      title.textContent = extra.title;
      title.style.top = (H / 2 - 21) + "px";
      const text = document.createElement("small");
      text.className = "so-text";
      text.textContent = extra.text;
      text.style.top = (H / 2 + 4) + "px";
      ct.append(icon, title, text);
      el.append(ct);
    } else if (kind === "tile") {
      el.className = "so-pn so-tile " + extra;
    } else {
      el.className = "so-pn " + (kind === "drk" ? "so-drk" : "so-glass");
    }
    el.style.width = W + "px";
    el.style.height = H + "px";
    return el;
  }

  function buildPanel([phi, arc, y, H, kind, extra]) {
    const n = Math.ceil(arc / MAX_STEP);
    const step = arc / n;
    const W = R * arc * RAD;           // comprimento do arco do painel
    const slice = W / n;               // largura que cada tira mostra
    const chord = 2 * R * Math.sin(step * RAD / 2) + 1.2; // largura da tira, levemente sobreposta
    const depth = R * Math.cos(step * RAD / 2);
    const content = makeContent(kind, extra, W, H);

    const group = document.createElement("div");
    group.className = "so-pnl";
    for (let i = 0; i < n; i++) {
      const angle = phi - arc / 2 + step * (i + 0.5);

      const strip = document.createElement("div");
      strip.className = "so-st";
      Object.assign(strip.style, {
        width: chord + "px", height: H + "px",
        left: -chord / 2 + "px", top: (y - H / 2) + "px",
        transform: `rotateY(${angle}deg) translateZ(${depth}px)`,
      });

      const slot = document.createElement("div");
      slot.className = "so-slice";
      slot.style.left = (-(i * slice) - (chord - slice) / 2) + "px";
      slot.style.width = W + "px";
      slot.style.height = H + "px";
      slot.appendChild(content.cloneNode(true));

      strip.appendChild(slot);
      group.appendChild(strip);
    }
    spin.appendChild(group);
    return { el: group, phi, back: null };
  }

  const panels = PANELS.map(buildPanel);

  // Gira o anel até o ângulo a; esconde o conteúdo dos painéis que ficam de costas.
  function place(a) {
    spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
    for (const p of panels) {
      const back = Math.cos((p.phi + a) * RAD) < 0.02;
      if (back !== p.back) {
        p.back = back;
        p.el.classList.toggle("so-bk", back);
      }
    }
  }

  place(0);
  if (reduceMotion) return;

  let angle = 0;
  let last = performance.now();
  // Só gira enquanto a seção está na tela.
  let visible = true;
  new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(wrap);
  function frame(now) {
    angle += (now - last) / 1000 * SPEED;
    last = now;
    if (visible) place(angle);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
