// Catálogo de certificados: busca, filtro por origem e paginação client-side.
(function () {
  var list = document.getElementById("cert-list");
  if (!list) return;

  var PER_PAGE = 24;
  var all = [];
  var filtered = [];
  var origem = "";
  var termo = "";
  var page = 0;

  var el = {
    total: document.getElementById("cert-total"),
    count: document.getElementById("cert-count"),
    error: document.getElementById("cert-error"),
    search: document.getElementById("cert-search"),
    prev: document.getElementById("cert-prev"),
    next: document.getElementById("cert-next"),
    pageLabel: document.getElementById("cert-page")
  };

  function applyFilters() {
    var t = termo.toLowerCase();
    filtered = all.filter(function (c) {
      if (origem && c.origem !== origem) return false;
      return !t || (c.titulo + " " + (c.instituicao || "")).toLowerCase().indexOf(t) !== -1;
    });
    page = 0;
    render();
  }

  function render() {
    var focado = document.activeElement;
    var pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    page = Math.min(page, pages - 1);
    list.textContent = "";

    filtered.slice(page * PER_PAGE, (page + 1) * PER_PAGE).forEach(function (c) {
      var li = document.createElement("li");
      li.className = "cert-item";
      var a = document.createElement("a");
      a.href = c.url_pdf;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = c.titulo;
      var sr = document.createElement("span");
      sr.className = "sr-only";
      sr.textContent = " (abre em nova aba)";
      a.appendChild(sr);
      var meta = document.createElement("span");
      meta.className = "mono cert-meta";
      meta.textContent = [c.origem, c.instituicao, c.data].filter(Boolean).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(" · ");
      li.appendChild(a);
      li.appendChild(meta);
      list.appendChild(li);
    });

    el.count.textContent = filtered.length + " resultado(s)";
    el.pageLabel.textContent = (page + 1) + " / " + pages;
    el.prev.disabled = page === 0;
    el.next.disabled = page >= pages - 1;
    if (focado && focado.disabled) (focado === el.next ? el.prev : el.next).focus();
  }

  el.search.addEventListener("input", function () {
    termo = el.search.value.trim();
    applyFilters();
  });

  document.querySelectorAll(".cert-filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      origem = btn.getAttribute("data-origem");
      document.querySelectorAll(".cert-filter").forEach(function (b) {
        var ativo = b === btn;
        b.classList.toggle("is-active", ativo);
        b.setAttribute("aria-pressed", ativo ? "true" : "false");
      });
      applyFilters();
    });
  });

  el.prev.addEventListener("click", function () { page -= 1; render(); });
  el.next.addEventListener("click", function () { page += 1; render(); });

  // Pastas por origem: os 4 primeiros certificados de cada origem saem em leque
  var pastas = document.getElementById("cert-pastas");

  function setOpen(pasta, open) {
    pasta.classList.toggle("open", open);
    pasta.querySelector(".cert-pasta-abrir").setAttribute("aria-expanded", String(open));
  }

  function montarPastas(certs) {
    var grupos = {};
    certs.forEach(function (c) {
      (grupos[c.origem] = grupos[c.origem] || []).push(c);
    });
    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    Object.keys(grupos).forEach(function (nome, idx) {
      var itens = grupos[nome];
      var pasta = document.createElement("div");
      pasta.className = "cert-pasta cert-pasta-" + (idx % 3);

      var back = document.createElement("div");
      back.className = "cert-pasta-back";
      pasta.appendChild(back);

      var arquivos = document.createElement("div");
      arquivos.className = "cert-arquivos";
      itens.slice(0, 4).forEach(function (c, i) {
        var a = document.createElement("a");
        a.className = "cert-arquivo";
        a.href = c.url_pdf;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = c.titulo;
        a.style.setProperty("--i", i);
        arquivos.appendChild(a);
      });
      pasta.appendChild(arquivos);

      var front = document.createElement("div");
      front.className = "cert-pasta-front";
      var abrir = document.createElement("button");
      abrir.type = "button";
      abrir.className = "cert-pasta-abrir";
      abrir.setAttribute("aria-expanded", "false");
      abrir.setAttribute("aria-label", "Abrir pasta " + nome + ", " + itens.length + " certificados");
      var texto = document.createElement("div");
      texto.className = "cert-pasta-texto";
      var titulo = document.createElement("h3");
      titulo.className = "cert-pasta-titulo";
      titulo.textContent = nome;
      var total = document.createElement("p");
      total.className = "cert-pasta-total mono";
      total.textContent = itens.length + " certificados";
      texto.appendChild(titulo);
      texto.appendChild(total);
      var ver = document.createElement("button");
      ver.type = "button";
      ver.className = "cert-pasta-ver btn btn-ghost";
      ver.textContent = "ver todos";
      ver.addEventListener("click", function (e) {
        e.stopPropagation();
        var filtro = document.querySelector('.cert-filter[data-origem="' + nome + '"]');
        if (filtro) filtro.click();
        document.getElementById("cert-search").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      front.appendChild(abrir);
      front.appendChild(texto);
      front.appendChild(ver);
      pasta.appendChild(front);

      if (canHover) {
        pasta.addEventListener("pointerenter", function () { setOpen(pasta, true); });
        pasta.addEventListener("pointerleave", function () { setOpen(pasta, false); });
      }
      abrir.addEventListener("click", function () { setOpen(pasta, !pasta.classList.contains("open")); });
      abrir.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(pasta, false); });

      pastas.appendChild(pasta);
    });

    // toque fora fecha a pasta aberta
    document.addEventListener("pointerdown", function (e) {
      pastas.querySelectorAll(".cert-pasta.open").forEach(function (p) {
        if (!p.contains(e.target)) setOpen(p, false);
      });
    });
    pastas.hidden = false;
  }

  // fetch não funciona em file://: nesse caso mostra o aviso da seção
  fetch("dados/certificacoes.json")
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (data) {
      all = data.certificados;
      el.total.textContent = all.length;
      montarPastas(all);
      applyFilters();
    })
    .catch(function () {
      el.error.hidden = false;
      var hint = document.getElementById("cert-hint");
      if (hint && location.protocol !== "file:") hint.hidden = true;
      el.count.textContent = "";
      el.prev.disabled = true;
      el.next.disabled = true;
    });
})();
