/* ============================================================
   Portfólio — Adam Gabriel Garcia de Souza
   Vanilla JS + GSAP/ScrollTrigger (CDN). Tudo degradável:
   sem GSAP, sem pointer fino ou com prefers-reduced-motion,
   o site permanece 100% funcional.
   ============================================================ */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var hasGsap = typeof window.gsap !== "undefined";
  var hasST = hasGsap && typeof window.ScrollTrigger !== "undefined";

  if (reduced) document.documentElement.classList.add("reduced");
  if (hasGsap && !reduced) document.documentElement.classList.add("gsap");
  if (hasST) window.gsap.registerPlugin(window.ScrollTrigger);

  /* ---------- Tema claro/escuro (localStorage com try/catch) ---------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var savedTheme = null;
  try { savedTheme = window.localStorage.getItem("theme"); } catch (e) { /* modo privado etc. */ }
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  function setTheme(next) {
    root.setAttribute("data-theme", next);
    try { window.localStorage.setItem("theme", next); } catch (e) { /* sem storage */ }
  }
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* ---------- Menu mobile ---------- */
  var menuToggle = document.getElementById("menu-toggle");
  var navMenu = document.getElementById("nav-menu");
  function closeMenu() {
    if (!navMenu) return;
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  }
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    navMenu.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Scroll spy ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[href^="#"]'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Barra de progresso de rolagem ---------- */
  var progressBar = document.getElementById("progress-bar");
  var ticking = false;
  function updateProgress() {
    ticking = false;
    if (!progressBar) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    progressBar.style.transform = "scaleX(" + Math.min(1, Math.max(0, ratio)) + ")";
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(updateProgress); }
  }, { passive: true });
  updateProgress();

  /* ---------- Cursor personalizado (só pointer fino, sem reduced) ---------- */
  if (finePointer && !reduced) {
    document.body.classList.add("has-cursor");
    var dot = document.getElementById("cursor-dot");
    var ring = document.getElementById("cursor-ring");
    var mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      if (dot) dot.style.transform = "translate(" + (mx - 4) + "px," + (my - 4) + "px)";
    }, { passive: true });
    (function loopCursor() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ring) ring.style.transform = "translate(" + (rx - ring.offsetWidth / 2) + "px," + (ry - ring.offsetHeight / 2) + "px)";
      window.requestAnimationFrame(loopCursor);
    })();
    document.addEventListener("mouseover", function (e) {
      if (ring) ring.classList.toggle("is-hover", !!e.target.closest("a, button, [data-tilt]"));
    }, { passive: true });
  }

  /* ---------- Botões magnéticos ---------- */
  if (finePointer && !reduced) {
    document.querySelectorAll(".magnetic").forEach(function (el) {
      var strength = 22;
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        el.style.transform = "translate(" + (x / r.width) * strength + "px," + (y / r.height) * strength + "px)";
      });
      el.addEventListener("mouseleave", function () {
        el.style.transition = "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)";
        el.style.transform = "translate(0, 0)";
        window.setTimeout(function () { el.style.transition = ""; }, 400);
      });
    });
  }

  /* ---------- Tilt + brilho nos cards de projeto ---------- */
  if (finePointer && !reduced) {
    document.querySelectorAll("[data-tilt]").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", px * 100 + "%");
        card.style.setProperty("--my", py * 100 + "%");
        var rotX = (0.5 - py) * 8;
        var rotY = (px - 0.5) * 10;
        card.style.transform = "perspective(900px) rotateX(" + rotX + "deg) rotateY(" + rotY + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
        card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
        window.setTimeout(function () { card.style.transition = ""; }, 500);
      });
    });
  }

  /* ---------- Texto decodificador do hero ---------- */
  function decodeText(el) {
    var finalText = el.textContent;
    if (reduced) { el.textContent = finalText; return; }
    var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>/";
    var frame = 0;
    var total = finalText.length;
    var timer = window.setInterval(function () {
      var out = "";
      for (var i = 0; i < total; i++) {
        var ch = finalText[i];
        if (ch === " ") { out += " "; continue; }
        out += i < frame ? ch : chars[Math.floor(Math.random() * chars.length)];
      }
      el.textContent = out;
      frame += 0.5;
      if (frame >= total) {
        window.clearInterval(timer);
        el.textContent = finalText;
      }
    }, 28);
  }

  /* ---------- Contadores animados ---------- */
  function animateCounters() {
    document.querySelectorAll(".stat-num").forEach(function (el) {
      var target = parseFloat(el.getAttribute("data-target") || "0");
      var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduced) {
        el.textContent = target.toFixed(decimals).replace(".", ",") + suffix;
        return;
      }
      var start = null;
      var dur = 1600;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals).replace(".", ",") + suffix;
        if (p < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    });
  }

  /* ---------- Fundo do hero: ruído animado em canvas 2D ---------- */
  var canvas = document.getElementById("hero-canvas");
  var ctx = canvas ? canvas.getContext("2d") : null;
  var mouse = { x: 0.5, y: 0.5 };
  var W = 0, H = 0;

  function resizeCanvas() {
    if (!canvas) return;
    var scale = 0.22; // baixa resolução + upscale = barato e suave
    W = Math.max(2, Math.floor(canvas.clientWidth * scale));
    H = Math.max(2, Math.floor(canvas.clientHeight * scale));
    canvas.width = W;
    canvas.height = H;
  }

  function hash(x, y) {
    var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function valueNoise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y);
    var xf = x - xi, yf = y - yi;
    var a = hash(xi, yi), b = hash(xi + 1, yi);
    var c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    var u = smooth(xf), v = smooth(yf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y) {
    return valueNoise(x, y) * 0.6 + valueNoise(x * 2.1, y * 2.1) * 0.28 + valueNoise(x * 4.3, y * 4.3) * 0.12;
  }

  var darkColors = [
    [9, 11, 15],      // fundo
    [62, 82, 112],    // ardosia
    [110, 160, 176]  // gelo
  ];
  var lightColors = [
    [244, 244, 245],
    [200, 200, 206],
    [222, 222, 228]
  ];

  function drawFrame(t) {
    if (!ctx) return;
    var light = root.getAttribute("data-theme") === "light";
    var C = light ? lightColors : darkColors;
    var img = ctx.createImageData(W, H);
    var data = img.data;
    var mx = mouse.x, my = mouse.y;
    for (var y = 0; y < H; y++) {
      for (var x = 0; x < W; x++) {
        var u = x / W, v = y / H;
        var n = fbm(u * 3 + t * 0.05, v * 3 - t * 0.04);
        var n2 = fbm(u * 6 - t * 0.07, v * 6 + t * 0.06);
        var dx = u - mx, dy = v - my;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var ripple = Math.max(0, 1 - dist * 2.2) * (0.5 + 0.5 * Math.sin(dist * 24 - t * 2.4));
        var m1 = Math.min(1, Math.max(0, n * 0.55 + ripple * 0.35));
        var m2 = Math.min(1, Math.max(0, n2 * 0.35 + ripple * 0.2));
        var r = C[0][0] + (C[1][0] - C[0][0]) * m1 + (C[2][0] - C[0][0]) * m2 * 0.5;
        var g = C[0][1] + (C[1][1] - C[0][1]) * m1 + (C[2][1] - C[0][1]) * m2 * 0.5;
        var b = C[0][2] + (C[1][2] - C[0][2]) * m1 + (C[2][2] - C[0][2]) * m2 * 0.5;
        var idx = (y * W + x) * 4;
        data[idx] = r; data[idx + 1] = g; data[idx + 2] = b; data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  if (canvas && ctx) {
    resizeCanvas();
    window.addEventListener("resize", function () { resizeCanvas(); if (reduced) drawFrame(0); });
    if (finePointer) {
      document.addEventListener("mousemove", function (e) {
        var r = canvas.getBoundingClientRect();
        mouse.x = (e.clientX - r.left) / r.width;
        mouse.y = (e.clientY - r.top) / r.height;
      }, { passive: true });
    }
    if (reduced) {
      drawFrame(0); // um frame estático
    } else {
      var t0 = performance.now();
      var heroVisible = true;
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          heroVisible = entries[0].isIntersecting;
        }, { threshold: 0 }).observe(canvas);
      }
      (function loop(now) {
        if (heroVisible) drawFrame((now - t0) / 1000);
        window.requestAnimationFrame(loop);
      })(t0);
    }
  }

  /* ---------- Animações GSAP / fallback ---------- */
  var heroTitleLines = document.querySelectorAll(".hero-title .line-inner");
  var decoderEl = document.getElementById("decoder");

  if (hasGsap && hasST && !reduced) {
    // Estado inicial controlado pelo GSAP
    window.gsap.set(heroTitleLines, { yPercent: 110 });
    window.gsap.set(".hero-eyebrow, .hero-lead, .hero-actions, .hero-stats, .scroll-hint", { autoAlpha: 0, y: 30 });

    var intro = window.gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .to(".hero-eyebrow", { autoAlpha: 1, y: 0, duration: 0.7 }, 0.2)
      .to(heroTitleLines, { yPercent: 0, duration: 1.1, stagger: 0.12, ease: "power4.out" }, 0.35)
      .to(".hero-lead", { autoAlpha: 1, y: 0, duration: 0.9 }, 1.0)
      .to(".hero-actions", { autoAlpha: 1, y: 0, duration: 0.9 }, 1.15)
      .to(".hero-stats", { autoAlpha: 1, y: 0, duration: 0.9, onStart: animateCounters }, 1.3)
      .to(".scroll-hint", { autoAlpha: 1, y: 0, duration: 0.8 }, 1.6);

    if (decoderEl) window.setTimeout(function () { decodeText(decoderEl); }, 1200);

    // Parallax do hero ao rolar
    window.gsap.to(".hero-content", {
      scrollTrigger: { trigger: "#inicio", start: "top top", end: "bottom top", scrub: true },
      y: 140, autoAlpha: 0.15, ease: "none"
    });

    // Reveals ao rolar com stagger por seção
    document.querySelectorAll(".section").forEach(function (section) {
      var items = section.querySelectorAll(".reveal");
      if (!items.length) return;
      window.gsap.from(items, {
        scrollTrigger: { trigger: section, start: "top 78%" },
        y: 40, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: "power3.out",
        clearProps: "transform,opacity,visibility"
      });
    });

    // Dots da timeline pulsam quando entram
    window.gsap.utils.toArray(".timeline-dot").forEach(function (d) {
      window.gsap.from(d, {
        scrollTrigger: { trigger: d, start: "top 85%" },
        scale: 0, duration: 0.5, ease: "back.out(2.5)"
      });
    });
  } else {
    // Fallback: IntersectionObserver + CSS (também cobre reduced motion)
    if (decoderEl) decodeText(decoderEl);
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reduced) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) { io.observe(el); });
      // Contadores disparam quando os stats entram
      var stats = document.querySelector(".hero-stats");
      if (stats) {
        new IntersectionObserver(function (entries, obs) {
          if (entries[0].isIntersecting) { animateCounters(); obs.disconnect(); }
        }, { threshold: 0.3 }).observe(stats);
      }
    } else {
      revealEls.forEach(function (el) { el.classList.add("in"); });
      animateCounters();
    }
    // Sem GSAP o título precisa aparecer
    heroTitleLines.forEach(function (el) { el.style.transform = "none"; });
  }
})();
