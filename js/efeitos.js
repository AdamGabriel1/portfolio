// Efeitos de cards: ondas nos cards de projeto, pilha de etapas na trajetória.
// Tudo é decoração: sem JS o conteúdo continua legível na ordem normal.
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- Ondas no fundo dos cards de projeto ---------- */
  const NS = "http://www.w3.org/2000/svg";
  const W = 400, H = 252, LINES = 26, STEP = 6;
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "card-waves");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    for (let j = 0; j < LINES; j++) {
      const y0 = 30 + j * 7;
      let d = "";
      for (let x = 0; x <= W; x += STEP) {
        // Amplitude máxima no meio e some nas bordas.
        const env = Math.sin((x / W) * Math.PI);
        const y = y0 + Math.sin(x * 0.024 + j * 0.28) * (10 + 9 * Math.sin(j * 0.45 + 1)) * env
                      + Math.sin(x * 0.06 + j * 0.7) * 3 * env;
        d += (x === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
      }
      const path = document.createElementNS(NS, "path");
      path.setAttribute("d", d);
      path.setAttribute("stroke-opacity", (0.12 + 0.4 * (j / LINES)).toFixed(2));
      path.setAttribute("stroke-width", j % 4 === 0 ? "1.2" : "0.8");
      svg.appendChild(path);
    }
    card.prepend(svg);
  });

  /* ---------- Trajetória em pilha ---------- */
  const items = [...document.querySelectorAll(".timeline-item")];
  if (items.length) {
    // Cada etapa ganha um invólucro: o reveal atua no item, a escala atua no invólucro.
    items.forEach((item, i) => {
      item.style.setProperty("--i", i);
      const shell = document.createElement("div");
      shell.className = "tl-shell";
      while (item.firstChild) shell.appendChild(item.firstChild);
      item.appendChild(shell);
    });

    if (!reduced) {
      const update = () => {
        for (let i = 0; i < items.length - 1; i++) {
          const item = items[i];
          const shell = item.querySelector(".tl-shell");
          const stuckTop = parseFloat(getComputedStyle(item).top);
          const nextTop = items[i + 1].getBoundingClientRect().top;
          // 0 com a próxima etapa longe; 1 quando ela já cobre esta.
          const range = Math.max(1, window.innerHeight * 0.8);
          const cover = clamp(1 - (nextTop - stuckTop) / range);
          shell.style.transform = `scale(${(1 - cover * 0.05).toFixed(4)})`;
          shell.style.filter = `brightness(${(1 - cover * 0.35).toFixed(3)})`; // escurece sem deixar transparecer
        }
        requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    }
  }
})();
