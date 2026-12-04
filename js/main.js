(function () {
  // Raiz = apresentação completa (32 telas). /app/ = só o aplicativo. /web/ = só o painel.
  var todas = window.CasaEloTELAS;
  var caminho = location.pathname;
  var cfg = { label: "Partners", start: "boasvindas", screens: todas, chip: "v15 · 32 telas" };

  if (/\/app\/?$/.test(caminho) || caminho.indexOf("/app/") !== -1) {
    cfg.screens = todas.filter(function (t) { return t.kind === "phone"; });
    cfg.start = "boasvindas";
    cfg.chip = "v15 · app do corretor";
  } else if (/\/web\/?$/.test(caminho) || caminho.indexOf("/web/") !== -1) {
    cfg.screens = todas.filter(function (t) { return t.kind === "desk"; });
    cfg.start = "web-login";
    cfg.chip = "v15 · painel web";
  }

  window.CasaElo.montar(cfg);
})();
