(function () {
  var ESTADO = { id: null, ordem: [], meta: {}, cfg: null, auto: null };

  var ICONES = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5"/></svg>',
    busca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/></svg>',
    carteira: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10.5h18"/><circle cx="16.5" cy="14.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8.5" width="16" height="4" rx="1"/><path d="M6.5 12.5V20h11v-7.5"/><path d="M12 8.5V20"/><path d="M12 8.5c-1.8 0-4.5-.8-4.5-2.7C7.5 4.6 8.7 4 9.7 4c1.6 0 2.3 2.6 2.3 4.5z"/><path d="M12 8.5c1.8 0 4.5-.8 4.5-2.7C16.5 4.6 15.3 4 14.3 4c-1.6 0-2.3 2.6-2.3 4.5z"/></svg>',
    sino: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.5a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10.5 19.5a2 2 0 0 0 3 0"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-5 4z"/></svg>'
  };

  function qs(nome) { return new URLSearchParams(location.search).get(nome); }

  function queryDaTela(id) {
    var p = new URLSearchParams(location.search);
    p.set("tela", id);
    if (document.body.classList.contains("apresentar")) p.set("modo", "apresentar");
    else p.delete("modo");
    var s = p.toString();
    return s ? "?" + s : "";
  }

  function ir(id) {
    if (!ESTADO.meta[id]) return;
    ESTADO.id = id;
    history.replaceState(null, "", location.pathname + queryDaTela(id));
    pintar();
  }

  function indice() { return ESTADO.ordem.indexOf(ESTADO.id); }

  function avancar(dir) {
    var prox = ESTADO.ordem[indice() + dir];
    if (prox) ir(prox);
  }

  function avisar(msg) {
    var dono = document.querySelector("#moldura .phone, #moldura .desk");
    if (!dono) return;
    dono.classList.add("desk-host");
    var t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.textContent = msg;
    dono.appendChild(t);
    requestAnimationFrame(function () { requestAnimationFrame(function () { t.classList.add("on"); }); });
    setTimeout(function () {
      t.classList.remove("on");
      setTimeout(function () { t.remove(); }, 450);
    }, 2400);
  }

  function ajustar() {
    var palco = document.querySelector(".palco");
    var moldura = document.getElementById("moldura");
    var aparelho = moldura.firstElementChild;
    if (!aparelho) return;
    var w = aparelho.offsetWidth, h = aparelho.offsetHeight;
    var escala = Math.min(1, (palco.clientWidth - 10) / w, (palco.clientHeight - 10) / h);
    moldura.style.transform = "scale(" + escala + ")";
    var redim = document.getElementById("redimensiona");
    redim.style.width = Math.ceil(w * escala) + "px";
    redim.style.height = Math.ceil(h * escala) + "px";
  }

  function contar(el) {
    var alvo = parseFloat(el.getAttribute("data-para"));
    if (isNaN(alvo)) return;
    var pref = el.getAttribute("data-prefixo") || "";
    var suf = el.getAttribute("data-sufixo") || "";
    var dec = parseInt(el.getAttribute("data-decimais") || "0", 10);
    var imediato = (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
      document.documentElement.classList.contains("sem-anim");
    if (imediato) {
      el.textContent = pref + alvo.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
      return;
    }
    var dur = 900, t0 = null;
    function passo(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      p = 1 - Math.pow(1 - p, 3);
      el.textContent = pref + (alvo * p).toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  function pintar() {
    var meta = ESTADO.meta[ESTADO.id];
    var moldura = document.getElementById("moldura");
    var nome = document.querySelector(".nome-tela");
    var contagem = document.querySelector(".contagem");
    nome.innerHTML = meta.title + "<small>" + meta.origem + " · " + ESTADO.cfg.label + "</small>";
    contagem.textContent = (indice() + 1) + " / " + ESTADO.ordem.length;
    document.querySelectorAll(".filmes button").forEach(function (b) {
      b.setAttribute("aria-current", b.getAttribute("data-go") === ESTADO.id ? "true" : "false");
    });

    var abas = [
      { ico: ICONES.home, tela: "inicio", rotulo: "Início" },
      { ico: ICONES.busca, tela: "vitrine", rotulo: "Vitrine" },
      { ico: ICONES.carteira, tela: "carteira", rotulo: "Carteira" },
      { ico: ICONES.cap, tela: "capacitacao", rotulo: "Benefícios" },
      { ico: ICONES.sino, tela: "alertas", rotulo: "Alertas" },
      { ico: ICONES.user, tela: "perfil", rotulo: "Perfil" }
    ];
    var navHtml = abas.map(function (a) {
      return '<button type="button"' + (a.tela ? ' data-go="' + a.tela + '"' : "") + (meta.tab === a.tela ? ' class="on"' : "") + ' aria-label="' + a.rotulo + '">' + a.ico + "</button>";
    }).join("");

    if (meta.kind === "desk") {
      moldura.innerHTML =
        '<div class="desk">' +
          '<div class="barra-topo"><b></b><b></b><b></b><span>partners.casaelo.com.br — painel da liderança</span></div>' +
          '<div class="web screen-in">' + meta.html + "</div>" +
        "</div>";
    } else {
      moldura.innerHTML =
        '<div class="phone">' +
          '<div class="status"><span>9:41</span><span>▮▮▮</span></div>' +
          '<div class="tela screen-in' + (meta.vip ? " tem-vip" : "") + '">' + meta.html + "</div>" +
          (meta.vip ? '<button class="botao-vip" type="button" aria-label="Falar com a Gerência e a Diretoria — canal VIP" data-aviso="No aplicativo, esta bolinha abre direto o WhatsApp da gerência e da diretoria.">' + ICONES.chat + "</button>" : "") +
          (meta.gate ? "" : '<nav class="nav-fixa" aria-label="Navegação do aplicativo">' + navHtml + "</nav>") +
        "</div>";
    }

    moldura.querySelectorAll("[data-go]").forEach(function (el) {
      el.addEventListener("click", function () { pararAuto(); ir(el.getAttribute("data-go")); });
    });
    moldura.querySelectorAll("[data-aviso]").forEach(function (el) {
      el.addEventListener("click", function () { avisar(el.getAttribute("data-aviso")); });
    });
    moldura.querySelectorAll("[data-salvar]").forEach(function (el) {
      el.addEventListener("click", function () {
        if (el.classList.contains("ocupado")) return;
        el.classList.add("ocupado");
        var original = el.innerHTML;
        el.innerHTML = '<span class="girando" aria-hidden="true"></span>' + el.getAttribute("data-salvar");
        setTimeout(function () { el.innerHTML = original; el.classList.remove("ocupado"); ir(el.getAttribute("data-go")); }, 620);
      });
    });
    moldura.querySelectorAll(".chip[data-press]").forEach(function (el) {
      el.addEventListener("click", function () {
        el.setAttribute("aria-pressed", el.getAttribute("aria-pressed") === "true" ? "false" : "true");
      });
    });
    moldura.querySelectorAll(".abas button[data-aba]").forEach(function (el) {
      el.addEventListener("click", function () {
        var escopo = el.closest(".px, .conteudo") || document;
        escopo.querySelectorAll(".abas button[data-aba]").forEach(function (c) {
          c.setAttribute("aria-pressed", c === el ? "true" : "false");
        });
        escopo.querySelectorAll(".aba[data-aba]").forEach(function (s) {
          s.hidden = s.getAttribute("data-aba") !== el.getAttribute("data-aba");
        });
      });
    });
    moldura.querySelectorAll(".conta[data-para]").forEach(contar);

    ajustar();
    requestAnimationFrame(function () { requestAnimationFrame(function () { moldura.classList.add("pronto"); }); });
  }

  function pararAuto() {
    if (ESTADO.auto) { clearInterval(ESTADO.auto); ESTADO.auto = null; }
    var b = document.getElementById("auto");
    if (b) b.setAttribute("aria-pressed", "false");
  }

  function ligarAuto() {
    pararAuto();
    document.getElementById("auto").setAttribute("aria-pressed", "true");
    ESTADO.auto = setInterval(function () {
      if (indice() >= ESTADO.ordem.length - 1) { pararAuto(); return; }
      avancar(1);
    }, 5000);
    if (indice() >= ESTADO.ordem.length - 1) ir(ESTADO.ordem[0]);
  }

  function montar(cfg) {
    ESTADO.cfg = cfg;
    ESTADO.ordem = cfg.screens.map(function (s) { return s.id; });
    cfg.screens.forEach(function (s) { ESTADO.meta[s.id] = s; });
    var apresentar = qs("modo") === "apresentar";
    if (apresentar) document.body.classList.add("apresentar");
    if (qs("sem_anim") === "1") document.documentElement.classList.add("sem-anim");
    document.title = "CASA ELO Partners — Protótipo animado";

    var grupos = {};
    cfg.screens.forEach(function (s) {
      var g = s.group || "Telas";
      (grupos[g] = grupos[g] || []).push(s);
    });
    var filmes = "";
    Object.keys(grupos).forEach(function (g) {
      filmes += "<h2>" + g + "</h2>";
      grupos[g].forEach(function (s) {
        filmes += '<button type="button" data-go="' + s.id + '">' + s.rotuloLista + "</button>";
      });
    });
    filmes += '<div class="nota-filmes"><b>Como navegar:</b> use ← e → do teclado, aperte <b>Apresentar</b> para o modo limpo (sem a lista) ou <b>Auto</b> para as telas passarem sozinhas. Tudo aqui é clicável e animado — dados fictícios, só para aprovação.</div>';

    document.body.insertAdjacentHTML("beforeend",
      '<div class="estudio">' +
        '<header class="topo-estudio">' +
          '<div class="logo"><span class="marca"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 10.5V19h11v-8.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>CASA ELO <em>PARTNERS</em></span><span class="versao">' + (cfg.chip || "v14 · 32 telas") + '</span></div>' +
          '<div class="grow"></div>' +
          '<div class="nome-tela"></div>' +
          '<button class="btn-icone" type="button" id="ant" aria-label="Tela anterior">←</button>' +
          '<div class="contagem"></div>' +
          '<button class="btn-icone" type="button" id="prox" aria-label="Próxima tela">→</button>' +
          '<button class="btn-texto" type="button" id="auto" aria-pressed="false">▶ Auto</button>' +
          '<button class="btn-texto" type="button" id="modo" aria-pressed="' + (apresentar ? "true" : "false") + '">Apresentar</button>' +
        "</header>" +
        '<aside class="filmes" aria-label="Lista de telas">' + filmes + "</aside>" +
        '<main class="palco"><div id="redimensiona"><div id="moldura"></div></div></main>' +
      "</div>");

    document.getElementById("ant").onclick = function () { pararAuto(); avancar(-1); };
    document.getElementById("prox").onclick = function () { pararAuto(); avancar(1); };
    document.getElementById("auto").onclick = function () {
      if (ESTADO.auto) pararAuto(); else ligarAuto();
    };
    document.getElementById("modo").onclick = function () {
      document.body.classList.toggle("apresentar");
      var ligado = document.body.classList.contains("apresentar");
      this.setAttribute("aria-pressed", ligado ? "true" : "false");
      var p = new URLSearchParams(location.search);
      if (ligado) p.set("modo", "apresentar"); else p.delete("modo");
      history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
      ajustar();
    };
    document.querySelectorAll(".filmes button[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { pararAuto(); ir(b.getAttribute("data-go")); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { pararAuto(); avancar(1); }
      if (e.key === "ArrowLeft") { pararAuto(); avancar(-1); }
    });
    window.addEventListener("resize", ajustar);

    var pedida = qs("tela");
    ir(ESTADO.meta[pedida] ? pedida : cfg.start);
  }

  window.CasaElo = { montar: montar, icones: ICONES };
})();
