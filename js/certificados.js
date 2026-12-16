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
      var meta = document.createElement("span");
      meta.className = "mono cert-meta";
      meta.textContent = [c.origem, c.instituicao, c.data].filter(Boolean).join(" · ");
      li.appendChild(a);
      li.appendChild(meta);
      list.appendChild(li);
    });

    el.count.textContent = filtered.length + " resultado(s)";
    el.pageLabel.textContent = (page + 1) + " / " + pages;
    el.prev.disabled = page === 0;
    el.next.disabled = page >= pages - 1;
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

  // fetch não funciona em file://: nesse caso mostra o aviso da seção
  fetch("dados/certificacoes.json")
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (data) {
      all = data.certificados;
      el.total.textContent = all.length;
      applyFilters();
    })
    .catch(function () {
      el.error.hidden = false;
      el.count.textContent = "";
      el.prev.disabled = true;
      el.next.disabled = true;
    });
})();
