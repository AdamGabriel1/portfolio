// Processo: os cartões voam para a grade conforme a rolagem avança pela seção.
// Sem JS ou com prefers-reduced-motion, os cartões ficam direto na grade.
(() => {
  const scene = document.getElementById("processo-cena");
  if (!scene) return;
  const glow = scene.querySelector(".proc-glow");
  const cards = [...scene.querySelectorAll(".proc-card")];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  // Ease-out com leve overshoot: o cartão pousa com um pequeno quique.
  const easeOutBack = (t) => {
    const c1 = 1.25, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // Início e duração de cada cartão, como fração da rolagem (0 a 1).
  const WINDOWS = [
    { start: 0.06, dur: 0.34 },
    { start: 0.16, dur: 0.34 },
    { start: 0.26, dur: 0.34 },
    { start: 0.36, dur: 0.34 },
  ];

  // Posição inicial de cada cartão: data-from="dx dy rotação escala".
  const starts = cards.map((card) => {
    const [dx, dy, rot, sc] = card.dataset.from.split(" ").map(Number);
    return { dx, dy, rot, sc };
  });

  let P = 0;       // progresso da rolagem, suavizado
  let target = 0;
  let visible = true;
  // Fora da tela não há o que desenhar: o loop só renderiza com a seção visível.
  new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(scene);

  function progress() {
    const rect = scene.getBoundingClientRect();
    const range = Math.max(1, rect.height - window.innerHeight);
    return clamp(-rect.top / range);
  }

  function render() {
    P = P + (target - P) * 0.12;
    if (Math.abs(target - P) < 0.0001) P = target;

    glow.style.opacity = String(clamp((P - 0.25) / 0.4) * 0.9);

    cards.forEach((card, i) => {
      const { start, dur } = WINDOWS[i];
      const local = clamp((P - start) / dur);
      const t = reduced ? 1 : easeOutBack(local);
      const s = starts[i];

      const x = s.dx * (1 - clamp(t));
      const y = s.dy * (1 - clamp(t));
      const rot = s.rot * (1 - easeInOut(clamp(local)));
      const scale = s.sc + (1 - s.sc) * clamp(t);
      card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      card.style.opacity = clamp(local * 3).toFixed(3);

      // O azul esvai para branco conforme o cartão pousa.
      const fill = reduced ? 0 : 1 - easeInOut(clamp((local - 0.35) / 0.65));
      card.querySelector(".proc-fill").style.opacity = fill.toFixed(3);
      card.classList.toggle("filled", fill > 0.5);
    });
  }

  function loop() {
    if (visible) {
      target = reduced ? 1 : progress();
      render();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
