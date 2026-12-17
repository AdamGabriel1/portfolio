// Carrossel de linguagens: compacto por padrão; passar o mouse, tocar ou Enter expande,
// e aí as imagens passam sozinhas. Setas, pontos e teclas ← → andam pelas imagens.
(() => {
  const reader = document.getElementById("linguagens");
  if (!reader) return;
  const slides = [...reader.querySelectorAll(".rd-slide")];
  const dots = [...reader.querySelectorAll(".rd-dots span")];
  const prev = reader.querySelector(".rd-arrow.prev");
  const next = reader.querySelector(".rd-arrow.next");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const INTERVAL = 4000;

  let index = 0;
  let timer = null;

  function show(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, j) => s.classList.toggle("is-on", j === index));
    dots.forEach((d, j) => d.classList.toggle("on", j === index));
  }
  function startCycle() {
    if (reduced || timer) return;
    timer = setInterval(() => show(index + 1), INTERVAL);
  }
  function stopCycle() {
    clearInterval(timer);
    timer = null;
  }
  function setOpen(open) {
    reader.setAttribute("aria-expanded", String(open));
    if (open) startCycle();
    else stopCycle();
  }
  function isOpen() {
    return reader.getAttribute("aria-expanded") === "true";
  }

  if (isFine) {
    reader.addEventListener("pointerenter", () => setOpen(true));
    reader.addEventListener("pointerleave", () => setOpen(false));
  }
  reader.addEventListener("click", (e) => {
    if (e.target.closest(".rd-arrow, .rd-dots, .rd-cta")) return;
    setOpen(!isOpen());
  });
  reader.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(!isOpen());
    } else if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "ArrowRight" && isOpen()) {
      show(index + 1);
    } else if (e.key === "ArrowLeft" && isOpen()) {
      show(index - 1);
    }
  });

  // Setas e pontos: mudam a imagem e reiniciam o tempo, para não trocar logo em seguida.
  function jump(i, e) {
    e.stopPropagation();
    show(i);
    stopCycle();
    startCycle();
  }
  prev.addEventListener("click", (e) => jump(index - 1, e));
  next.addEventListener("click", (e) => jump(index + 1, e));
  dots.forEach((d, j) => d.addEventListener("click", (e) => jump(j, e)));
  reader.querySelector(".rd-cta").addEventListener("click", (e) => e.stopPropagation());

  show(0);
})();
