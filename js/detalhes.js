// Detalhes do site: céu estrelado, luz nos cartões, títulos decodificados, paleta Ctrl+K e rodapé vivo.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };

  /* céu com paralaxe e estrelas cadentes */
  if (!calm) {
    const c = make("canvas", "ceu");
    c.setAttribute("aria-hidden", "true");
    document.body.prepend(c);
    const x = c.getContext("2d");
    const stars = Array.from({ length: 90 }, () => [Math.random(), Math.random(), Math.random()]);
    let shot = null;
    const size = () => { c.width = innerWidth; c.height = innerHeight; };
    addEventListener("resize", size);
    size();
    const draw = (t) => {
      x.clearRect(0, 0, c.width, c.height);
      x.fillStyle = x.strokeStyle = getComputedStyle(document.body).color;
      for (const [sx, sy, z] of stars) {
        x.globalAlpha = 0.15 + 0.35 * Math.abs(Math.sin(t / 1400 + z * 20));
        const y = (((sy * c.height - scrollY * z * 0.25) % c.height) + c.height) % c.height;
        x.fillRect(sx * c.width, y, z * 2, z * 2);
      }
      if (!shot && Math.random() < 0.003) shot = { x: Math.random() * c.width, y: Math.random() * c.height * 0.5, a: 1 };
      if (shot) {
        x.globalAlpha = shot.a;
        x.beginPath(); x.moveTo(shot.x, shot.y); x.lineTo(shot.x - 90, shot.y - 36); x.stroke();
        shot.x += 11; shot.y += 4.4; shot.a -= 0.02;
        if (shot.a <= 0) shot = null;
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  /* luz que segue o ponteiro na borda dos cartões */
  addEventListener("pointermove", (e) => {
    const card = e.target.closest?.(".skill-group, .about-card, .contact-card, .blog-card, .tl-shell, .card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--sx", e.clientX - r.left + "px");
    card.style.setProperty("--sy", e.clientY - r.top + "px");
  }, { passive: true });

  /* títulos de seção se decodificam ao aparecer */
  if (!calm) {
    const io = new IntersectionObserver((entries) => entries.forEach(({ target: h, isIntersecting }) => {
      if (!isIntersecting) return;
      io.unobserve(h);
      const final = h.textContent;
      h.setAttribute("aria-label", final);
      let n = 0;
      const id = setInterval(() => {
        h.textContent = [...final].map((ch, i) => (i < n || ch === " " ? ch : "01<>/#$_"[(Math.random() * 8) | 0])).join("");
        if (n++ >= final.length) { clearInterval(id); h.textContent = final; }
      }, 35);
    }), { threshold: 0.8 });
    document.querySelectorAll(".section-head h2").forEach((h) => io.observe(h));
  }

  /* paleta de comandos (Ctrl+K) */
  const dlg = make("dialog", "paleta");
  dlg.setAttribute("aria-label", "Ir para uma seção ou página");
  const input = make("input", "mono");
  input.placeholder = "$ ir para…";
  input.setAttribute("aria-label", "Filtrar destinos");
  const list = make("ul");
  dlg.append(input, list);
  const links = [...document.querySelectorAll(".nav-menu a")].map((a) => {
    const item = make("li"), link = make("a", "", a.textContent.trim());
    link.href = a.getAttribute("href");
    link.addEventListener("click", () => dlg.close());
    item.append(link);
    list.append(item);
    return item;
  });
  const filter = () => links.forEach((li) => { li.hidden = !li.textContent.toLowerCase().includes(input.value.toLowerCase()); });
  input.addEventListener("input", filter);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") links.find((li) => !li.hidden)?.firstChild.click();
  });
  const open = () => { if (dlg.open) return; input.value = ""; filter(); dlg.showModal(); };
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); }
  });
  const hint = make("button", "paleta-botao mono", "Ctrl K");
  hint.setAttribute("aria-label", "Abrir paleta de comandos");
  hint.addEventListener("click", open);
  document.body.append(dlg, hint);

  /* rodapé: hora local em Maués */
  const foot = document.querySelector(".footer-inner");
  if (foot) {
    const clock = make("span", "mono");
    const fmt = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Manaus", hour: "2-digit", minute: "2-digit" });
    const tick = () => { clock.textContent = "Maués, AM · " + fmt.format(new Date()); };
    tick();
    setInterval(tick, 15000);
    foot.append(clock);
  }

  /* o título da aba chama de volta */
  const title = document.title;
  document.addEventListener("visibilitychange", () => { document.title = document.hidden ? "$ volte logo_" : title; });
  console.log("%c adam.dev %c curioso? o código está em github.com/AdamGabriel1", "background:#fff;color:#000", "");
})();
