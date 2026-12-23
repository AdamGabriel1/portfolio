// Páginas internas do portfólio. Cada página declara o que carregar em <body data-pagina="...">.
(function () {
  // ---------- Tema (mesma chave do blog: tema-preferido; padrão escuro) ----------
  var html = document.documentElement;
  var salvo = null;
  try { salvo = localStorage.getItem("tema-preferido"); } catch (e) {}
  html.setAttribute("data-theme", salvo || "dark");
  var botaoTema = document.getElementById("theme-toggle");
  if (botaoTema) botaoTema.addEventListener("click", function () {
    var novo = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", novo);
    try { localStorage.setItem("tema-preferido", novo); } catch (e) {}
  });

  // ---------- Helpers ----------
  function el(tag, attrs, texto) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (texto !== undefined && texto !== null) n.textContent = texto;
    return n;
  }
  function carregar(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }
  function mostrarErro(id) {
    var n = document.getElementById(id);
    if (!n) return;
    n.hidden = false;
    // Dica de servidor local só faz sentido quando a página foi aberta direto do disco (file://)
    if (location.protocol === "file:") n.textContent += " Abra o site por um servidor local (veja o README).";
  }
  // Link que abre em nova aba: avisa o leitor de tela
  function novaAba(a) {
    a.appendChild(el("span", { "class": "sr-only" }, " (abre em nova aba)"));
    return a;
  }
  function anoDe(texto) {
    var m = /(\d{4})/.exec(texto || "");
    return m ? m[1] : "";
  }

  var pagina = document.body.getAttribute("data-pagina");

  // ---------- Certificados ----------
  function certificados() {
    var lista = document.getElementById("lista");
    var busca = document.getElementById("busca");
    var anoSel = document.getElementById("ano");
    var contador = document.getElementById("contador");
    var pag = document.getElementById("pager");
    var prev = document.getElementById("prev");
    var next = document.getElementById("next");
    var pageLabel = document.getElementById("pagina-atual");
    var POR_PAGINA = 48;
    var todos = [], filtrados = [], origem = "", termo = "", ano = "", pagAtual = 0;

    function aplicar() {
      var t = termo.toLowerCase();
      filtrados = todos.filter(function (c) {
        if (origem && c.origem !== origem) return false;
        if (ano && anoDe(c.data) !== ano) return false;
        return !t || (c.titulo + " " + (c.instituicao || "")).toLowerCase().indexOf(t) !== -1;
      });
      pagAtual = 0;
      render();
    }
    function render() {
      var focado = document.activeElement;
      var paginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
      pagAtual = Math.min(pagAtual, paginas - 1);
      lista.textContent = "";
      filtrados.slice(pagAtual * POR_PAGINA, (pagAtual + 1) * POR_PAGINA).forEach(function (c) {
        var item = el("li");
        var card = el("article", { "class": "card" });
        var h = el("h3");
        var a = el("a", { href: c.url_pdf, target: "_blank", rel: "noopener noreferrer" }, c.titulo);
        h.appendChild(novaAba(a));
        card.appendChild(h);
        card.appendChild(el("p", { "class": "card-meta" }, [c.origem, c.instituicao, c.data].filter(Boolean).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(" · ")));
        item.appendChild(card);
        lista.appendChild(item);
      });
      if (!filtrados.length) lista.appendChild(el("li", { "class": "aviso-dados" }, "Nenhum certificado encontrado com esses filtros."));
      contador.textContent = filtrados.length + " certificado(s)";
      pageLabel.textContent = (pagAtual + 1) + " / " + paginas;
      prev.disabled = pagAtual === 0;
      next.disabled = pagAtual >= paginas - 1;
      // Se o botão que tinha o foco foi desabilitado, o foco vai para o outro botão
      if (focado && focado.disabled) (focado === next ? prev : next).focus();
      pag.hidden = paginas <= 1;
    }

    // Anos disponíveis, do mais recente para o mais antigo
    carregar("dados/certificacoes.json").then(function (d) {
      todos = d.certificados;
      var anos = {};
      todos.forEach(function (c) { var y = anoDe(c.data); if (y) anos[y] = true; });
      Object.keys(anos).sort().reverse().forEach(function (y) {
        anoSel.appendChild(el("option", { value: y }, y));
      });
      aplicar();
    }).catch(function () { mostrarErro("erro"); });

    busca.addEventListener("input", function () { termo = busca.value.trim(); aplicar(); });
    anoSel.addEventListener("change", function () { ano = anoSel.value; aplicar(); });
    document.querySelectorAll(".chip[data-origem]").forEach(function (b) {
      b.addEventListener("click", function () {
        origem = b.getAttribute("data-origem");
        document.querySelectorAll(".chip[data-origem]").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
        aplicar();
      });
    });
    prev.addEventListener("click", function () { pagAtual--; render(); });
    next.addEventListener("click", function () { pagAtual++; render(); });
  }

  // ---------- Projetos ----------
  function projetos() {
    var lista = document.getElementById("lista");
    var busca = document.getElementById("busca");
    var linguagem = document.getElementById("linguagem");
    var contador = document.getElementById("contador");
    var todos = [];

    function render() {
      var t = busca.value.trim().toLowerCase();
      var lang = linguagem.value;
      var f = todos.filter(function (p) {
        if (lang && p.linguagem !== lang) return false;
        return !t || (p.nome + " " + p.descricao).toLowerCase().indexOf(t) !== -1;
      });
      lista.textContent = "";
      f.forEach(function (p) {
        var item = el("li");
        var card = el("article", { "class": "card" });
        var h = el("h3");
        h.appendChild(novaAba(el("a", { href: p.url, target: "_blank", rel: "noopener noreferrer" }, p.nome)));
        card.appendChild(h);
        card.appendChild(el("p", {}, (p.descricao || "").trim() || "Sem descrição."));
        card.appendChild(el("p", { "class": "card-meta" }, [p.linguagem || "—", "atualizado em " + p.atualizado].join(" · ")));
        item.appendChild(card);
        lista.appendChild(item);
      });
      if (!f.length) lista.appendChild(el("li", { "class": "aviso-dados" }, "Nenhum repositório encontrado com esses filtros."));
      contador.textContent = f.length + " de " + todos.length + " repositório(s)";
    }

    carregar("dados/projetos.json").then(function (d) {
      todos = d;
      var langs = {};
      todos.forEach(function (p) { if (p.linguagem) langs[p.linguagem] = true; });
      Object.keys(langs).sort().forEach(function (l) { linguagem.appendChild(el("option", { value: l }, l)); });
      render();
    }).catch(function () { mostrarErro("erro"); });

    busca.addEventListener("input", render);
    linguagem.addEventListener("change", render);
  }

  // ---------- Pesquisa (PCCT) ----------
  function pesquisa() {
    var raiz = document.getElementById("pesquisa");
    function bloco(titulo) {
      var s = el("section", { "class": "bloco" });
      s.appendChild(el("h2", {}, titulo));
      raiz.appendChild(s);
      return s;
    }
    function tabela(legenda, colunas, linhas) {
      var wrap = el("div", { "class": "table-wrap" });
      var t = el("table");
      t.appendChild(el("caption", {}, legenda));
      var thead = el("tr");
      colunas.forEach(function (c) { thead.appendChild(el("th", { scope: "col" }, c[1])); });
      var th = el("thead");
      th.appendChild(thead);
      t.appendChild(th);
      var tbody = el("tbody");
      linhas.forEach(function (l) {
        var tr = el("tr");
        colunas.forEach(function (c) { tr.appendChild(el("td", {}, String(l[c[0]]))); });
        tbody.appendChild(tr);
      });
      t.appendChild(tbody);
      wrap.appendChild(t);
      return wrap;
    }

    carregar("dados/pesquisa.json").then(function (p) {
      var cab = el("header", { "class": "pagina-head" });
      cab.appendChild(el("p", { "class": "eyebrow mono" }, p.curso + " · " + p.ano));
      cab.appendChild(el("h1", {}, p.titulo));
      cab.appendChild(el("p", { "class": "section-sub" }, p.autores.join(", ") + ". Orientador: " + p.orientador + ". " + p.instituicao + "."));
      raiz.appendChild(cab);

      var meta = el("dl", { "class": "metadados" });
      [["Ano", p.ano], ["Instituição", p.instituicao], ["Orientador", p.orientador]].forEach(function (x) {
        var d = el("div");
        d.appendChild(el("dt", {}, x[0]));
        d.appendChild(el("dd", {}, x[1]));
        meta.appendChild(d);
      });
      raiz.appendChild(meta);

      var r = bloco("Resumo");
      r.appendChild(el("p", { "class": "resumo-texto" }, p.resumo));
      r.appendChild(el("p", { "class": "mono", "style": "color: var(--muted)" }, "Palavras-chave: " + p.palavrasChave.join(" · ")));

      var ab = bloco("Abstract");
      ab.appendChild(el("p", { "class": "resumo-texto", "lang": "en" }, p.abstract));
      ab.appendChild(el("p", { "class": "mono muted", "lang": "en" }, "Keywords: " + p.keywords.join(" · ")));

      var m = bloco("Metodologia");
      var ul = el("ul", { "class": "lista-simples" });
      p.metodologia.forEach(function (x) { ul.appendChild(el("li", {}, x)); });
      m.appendChild(ul);

      var red = bloco("Resultados");
      var ur = el("ul", { "class": "lista-simples" });
      p.reducoes.forEach(function (x) {
        var li = el("li");
        li.appendChild(el("strong", {}, x.rotulo + ": "));
        li.appendChild(el("span", { "class": "destaque-valor" }, x.valor));
        li.appendChild(el("span", { "class": "mono" }, "  (" + x.calculo + ")"));
        ur.appendChild(li);
      });
      red.appendChild(ur);

      bloco("Tempo de provisionamento").appendChild(tabela(p.tabela3.legenda,
        [["distribuicao", "Distribuição"], ["instalacao", "Instalação"], ["posInstalacao", "Pós-instalação"], ["configuracao", "Configuração"], ["total", "Total (min)"]],
        p.tabela3.linhas));
      bloco("Impacto operacional").appendChild(tabela(p.tabela5.legenda,
        [["item", "Item"], ["tradicional", "Tradicional"], ["nixos", "NixOS"]],
        p.tabela5.linhas));

      var lk = bloco("Links");
      var ulk = el("ul", { "class": "lista-simples" });
      p.links.forEach(function (x) {
        var li = el("li");
        li.appendChild(el("a", { href: x.url, target: "_blank", rel: "noopener noreferrer" }, x.rotulo + " ↗"));
        ulk.appendChild(li);
      });
      lk.appendChild(ulk);
    }).catch(function () { mostrarErro("erro"); });
  }

  // ---------- Trajetória ----------
  function trajetoria() {
    var lista = document.getElementById("timeline");
    lista.setAttribute("aria-busy", "true");
    carregar("dados/linha-do-tempo.json").then(function (d) {
      if (!d.eventos || !d.eventos.length) throw new Error("linha do tempo vazia");
      d.eventos.forEach(function (e) {
        var item = el("li", { "class": "timeline-item" });
        item.appendChild(el("span", { "class": "timeline-dot", "aria-hidden": "true" }));
        var data = el("p", { "class": "timeline-date" });
        data.appendChild(el("time", {}, e.data));
        item.appendChild(data);
        item.appendChild(el("h2", {}, e.titulo));
        item.appendChild(el("p", {}, e.descricao));
        lista.appendChild(item);
      });
    }).catch(function () { mostrarErro("erro"); })
      .finally(function () { lista.removeAttribute("aria-busy"); });
  }

  // ---------- Ecossistema OFS: gráfico do histórico ----------
  function grafico(alvo, entradas, rotulo) {
    var W = 480, H = 180, pad = 28, ns = "http://www.w3.org/2000/svg";
    var max = Math.max.apply(null, entradas.map(function (e) { return e.total_ms; })) * 1.1 || 1;
    var x = function (i) { return pad + (entradas.length === 1 ? (W - 2 * pad) / 2 : i * (W - 2 * pad) / (entradas.length - 1)); };
    var y = function (v) { return H - pad - (v / max) * (H - 2 * pad); };
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", rotulo);
    function mk(tag, attrs) {
      var n = document.createElementNS(ns, tag);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      return n;
    }
    svg.appendChild(mk("line", { x1: pad, y1: H - pad, x2: W - pad, y2: H - pad, stroke: "rgba(128,128,128,.4)" }));
    svg.appendChild(mk("polyline", { points: entradas.map(function (e, i) { return x(i) + "," + y(e.total_ms); }).join(" "), fill: "none", stroke: "var(--cyan)", "stroke-width": 2 }));
    entradas.forEach(function (e, i) {
      var c = mk("circle", { cx: x(i), cy: y(e.total_ms), r: 4, fill: "var(--electric)" });
      var t = document.createElementNS(ns, "title");
      t.textContent = e.commit.slice(0, 7) + " · " + e.data.slice(0, 10) + " · " + e.total_ms.toFixed(1) + " ms";
      c.appendChild(t);
      svg.appendChild(c);
    });
    alvo.textContent = "";
    alvo.appendChild(svg);
  }
  function ofs() {
    var fontes = [
      ["ofs-grafico-linguagem", "ofs-info-linguagem", "https://raw.githubusercontent.com/AdamGabriel1/Obsidian-Fault-Script/bench-historico/historico.json"],
      ["ofs-grafico-libs", "ofs-info-libs", "https://raw.githubusercontent.com/AdamGabriel1/ofs-libs/bench-historico/historico.json"]
    ];
    fontes.forEach(function (f) {
      var alvo = document.getElementById(f[0]);
      var info = document.getElementById(f[1]);
      carregar(f[2]).then(function (d) {
        var e = d.entradas;
        if (!e.length) { alvo.textContent = "Ainda sem medições."; return; }
        grafico(alvo, e, alvo.id === "ofs-grafico-libs" ? "Desempenho das bibliotecas ofs-libs por commit" : "Desempenho da linguagem OFS por commit");
        var u = e[e.length - 1];
        info.textContent = e.length + " medição(ões) · último commit " + u.commit.slice(0, 7) + " · " + u.total_ms.toFixed(1) + " ms";
      }).catch(function () { alvo.textContent = "Não foi possível carregar o histórico."; });
    });
  }

  var rotas = { certificados: certificados, projetos: projetos, pesquisa: pesquisa, trajetoria: trajetoria, ofs: ofs };
  if (rotas[pagina]) rotas[pagina]();
})();
