(function () {
  // Raiz = apresentação completa (19 telas). /app/ = só o aplicativo. /web/ = só o painel.
  var todas = window.CasaEloTELAS;
  var caminho = location.pathname;
  var cfg = { label: "Partners", start: "boasvindas", screens: todas, chip: "v13 · 33 telas" };

  if (/\/app\/?$/.test(caminho) || caminho.indexOf("/app/") !== -1) {
    cfg.screens = todas.filter(function (t) { return t.kind === "phone"; });
    cfg.start = "boasvindas";
    cfg.chip = "v13 · app do corretor";
  } else if (/\/web\/?$/.test(caminho) || caminho.indexOf("/web/") !== -1) {
    cfg.screens = todas.filter(function (t) { return t.kind === "desk"; });
    cfg.start = "web-login";
    cfg.chip = "v13 · painel web";
  }

  window.CasaElo.montar(cfg);
})();
