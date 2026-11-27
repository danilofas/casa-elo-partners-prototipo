(function () {
  var I = window.CasaElo.icones;
  var CASA = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="rgba(255,255,255,.10)"/><circle cx="60" cy="60" r="40" fill="rgba(255,255,255,.16)"/><path d="M36 66 60 44l24 22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 62v22h36V62" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="73" r="4.5" fill="#fff"/></svg>';
  var LOGO = function (esp) { return '<div style="font-weight:700;letter-spacing:2.5px;font-size:15px">CASA ELO <span style="opacity:.85;font-weight:500">' + (esp || "PARTNERS") + "</span></div>"; };

window.CasaEloTELAS = [

  { id: "boasvindas", kind: "phone", gate: true, tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Boas-vindas", rotuloLista: "1 · Boas-vindas (abertura)", vip: null,
    html: '<div class="hero">' +
      CASA +
      '<div class="selo">PROGRAMA CONVIDADO · ACESSO RESTRITO</div>' +
      LOGO() +
      '<p style="font-size:11.5px;opacity:.9;margin-top:8px;line-height:1.65">O programa fechado para corretores autônomos: imóveis exclusivos, comissão em dia e capacitação que destrava sua carreira.</p>' +
      '<button class="botao" type="button" style="background:#fff;color:var(--vermelho);max-width:200px;margin:18px auto 0" data-salvar="Abrindo…" data-go="inicio">Começar agora</button>' +
      '<button type="button" style="background:none;border:0;color:inherit;font-family:inherit;font-size:11px;opacity:.85;margin-top:14px" data-go="convite">Já é parceiro? <b>Entrar com convite</b></button>' +
      '<div class="prova">' +
        "<div><b class=\"conta\" data-para=\"38\">38</b>parceiros ativos</div>" +
        "<div><b>R$ 4,2 mi</b>vendas no mês</div>" +
        "<div><b>97%</b>repasses em dia</div>" +
      "</div>" +
    "</div>" },

  { id: "login", kind: "phone", gate: true, tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Entrar no app", rotuloLista: "2 · Entrar no app (login)", vip: null,
    html: '<div class="hero" style="flex:none;height:190px;justify-content:center;padding-top:26px">' +
      '<div class="arte-curta" style="display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="width:64px;height:64px"><rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M10.5 18.5h3"/></svg></div>' +
      '<div class="selo">BEM-VINDO DE VOLTA</div>' +
      LOGO() +
      '<p style="font-size:11px;opacity:.88;margin-top:8px;line-height:1.6">Sua conexão direta com a gerência, a diretoria e os imóveis exclusivos.</p>' +
    "</div>" +
    '<div class="px" style="margin-top:-24px;position:relative;z-index:2;padding-bottom:14px">' +
      '<div class="card" style="box-shadow:0 12px 28px rgba(33,27,25,.14)">' +
        '<div class="h4">Entrar no aplicativo</div>' +
        '<div class="sub">Use o celular e a senha da gerência.</div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg><b>(51) 98123-4567</b></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg><b>••••••••</b></div>' +
        '<button class="botao" type="button" data-salvar="Entrando…" data-go="inicio">Entrar</button>' +
        '<div class="sub" style="text-align:center;margin-top:10px">Esqueceu a senha? <b>Falar com a Gerência</b></div>' +
      "</div>" +
      '<button class="card click" type="button" data-go="convite" style="display:flex;width:100%;text-align:left;align-items:center;gap:12px">' +
        '<div class="lista" style="flex:1"><div style="border:0;padding:0"><div class="ico" style="background:var(--vermelho-claro);color:var(--vermelho)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10a2 2 0 0 0 0 4v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3a2 2 0 0 1 0-4V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"/><path d="M13 5v2m0 3v2m0 3v2" stroke-dasharray="0.1 4"/></svg></div><div class="txt"><b>Recebeu um convite?</b><small>Entrar com o código privado da gerência.</small></div></div></div>' +
      "</button>" +
    "</div>" },

  { id: "convite", kind: "phone", gate: true, tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Convite privado", rotuloLista: "3 · Convite privado (código + QR)", vip: null,
    html: '<div style="background:linear-gradient(165deg,var(--vermelho-escuro),var(--vermelho));color:#fff;justify-content:center;text-align:center;padding:0 26px;flex:1;display:flex;flex-direction:column">' +
      '<div class="selo">CONVITE PRIVADO</div>' +
      LOGO() +
      '<div style="font-size:17px;font-weight:700;line-height:1.4;margin-top:8px">Programa fechado<br>para parceiros</div>' +
      '<p style="font-size:11px;opacity:.85;margin:8px 0 16px;line-height:1.6">Escaneie o QR da gerência ou digite o código que você recebeu.</p>' +
      '<div class="qr"><svg viewBox="0 0 21 21" aria-hidden="true">' +
        '<rect x="0" y="0" width="7" height="7" fill="#211B19"/><rect x="1" y="1" width="5" height="5" fill="#fff"/><rect x="2" y="2" width="3" height="3" fill="#211B19"/>' +
        '<rect x="14" y="0" width="7" height="7" fill="#211B19"/><rect x="15" y="1" width="5" height="5" fill="#fff"/><rect x="16" y="2" width="3" height="3" fill="#211B19"/>' +
        '<rect x="0" y="14" width="7" height="7" fill="#211B19"/><rect x="1" y="15" width="5" height="5" fill="#fff"/><rect x="2" y="16" width="3" height="3" fill="#211B19"/>' +
        '<rect x="9" y="1" width="1" height="1" fill="#211B19"/><rect x="11" y="2" width="1" height="1" fill="#211B19"/><rect x="9" y="3" width="1" height="1" fill="#211B19"/><rect x="10" y="4" width="1" height="1" fill="#211B19"/><rect x="12" y="5" width="1" height="1" fill="#211B19"/><rect x="9" y="6" width="1" height="1" fill="#211B19"/><rect x="20" y="9" width="1" height="1" fill="#211B19"/><rect x="16" y="9" width="1" height="1" fill="#211B19"/><rect x="18" y="9" width="1" height="1" fill="#211B19"/>' +
        '<rect x="1" y="9" width="1" height="1" fill="#211B19"/><rect x="3" y="9" width="1" height="1" fill="#211B19"/><rect x="5" y="10" width="1" height="1" fill="#211B19"/><rect x="9" y="9" width="2" height="1" fill="#211B19"/><rect x="12" y="10" width="1" height="1" fill="#211B19"/>' +
        '<rect x="1" y="11" width="1" height="1" fill="#211B19"/><rect x="3" y="12" width="1" height="1" fill="#211B19"/><rect x="6" y="11" width="1" height="1" fill="#211B19"/><rect x="9" y="12" width="1" height="1" fill="#211B19"/><rect x="15" y="12" width="1" height="1" fill="#211B19"/>' +
        '<rect x="9" y="15" width="1" height="1" fill="#211B19"/><rect x="11" y="15" width="1" height="1" fill="#211B19"/><rect x="13" y="16" width="1" height="1" fill="#211B19"/><rect x="10" y="18" width="1" height="1" fill="#211B19"/><rect x="14" y="18" width="1" height="1" fill="#211B19"/><rect x="17" y="15" width="1" height="1" fill="#211B19"/><rect x="19" y="16" width="1" height="1" fill="#211B19"/><rect x="12" y="19" width="1" height="1" fill="#211B19"/><rect x="15" y="19" width="1" height="1" fill="#211B19"/><rect x="20" y="19" width="1" height="1" fill="#211B19"/>' +
      "</svg></div>" +
      '<div class="campo" style="background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.4);color:#fff;text-align:center;justify-content:center;margin-top:0"><b style="color:#fff">CASA-EL0-2481</b></div>' +
      '<button class="botao" type="button" style="background:#fff;color:var(--vermelho)" data-salvar="Validando convite…" data-go="inicio">Entrar com convite</button>' +
      '<button type="button" style="background:none;border:0;color:inherit;font-family:inherit;font-size:11px;opacity:.85;margin-top:14px" data-aviso="No aplicativo, abre a conversa com a gerência para receber o convite.">Não recebeu seu convite? <b>Falar com a Gerência</b></button>' +
    "</div>" },

  { id: "inicio", kind: "phone", tab: "inicio",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Início", rotuloLista: "4 · Início (meta do mês)", 
    vip: "Gerência &amp; Diretoria<small>Canal VIP direto, sem intermediários</small>",
    html: '<div class="appbar"><div class="logo-app">CASA ELO <span>PARTNERS</span></div><button class="icone-app" type="button" data-aviso="No aplicativo, abre as notificações do corretor." aria-label="Notificações">' + I.sino + '<i class="ping-dot"></i></button></div>' +
    '<div class="px" style="padding-bottom:14px">' +
      '<div style="display:flex;align-items:center;gap:12px;margin-top:4px;margin-bottom:16px">' +
        '<div class="avatar">MV</div>' +
        '<div style="min-width:0"><div class="h4">Olá, Marcos</div><div class="sub">Parceiro <span class="selo-nivel">OURO</span> · Região Sul</div></div>' +
      "</div>" +
      '<div class="card" style="display:flex;gap:14px;align-items:center;padding:20px 16px">' +
        '<div class="anel-wrap">' +
          '<svg class="anel" viewBox="0 0 42 42" aria-hidden="true"><circle class="fundo" cx="21" cy="21" r="15.9" pathLength="100"/><circle class="prog" cx="21" cy="21" r="15.9" pathLength="100" style="--w:62"/></svg>' +
          '<div class="anel-rotulo"><b>62%</b><span>da meta</span></div>' +
        "</div>" +
        '<div style="min-width:0;flex:1">' +
          '<div class="sub">Comissão no mês</div>' +
          '<div class="preco conta" data-para="12400" data-prefixo="R$ " style="font-size:24px">R$ 12.400</div>' +
          '<div class="sub" style="margin-top:2px">faltam R$ 7.600 para os R$ 20.000</div>' +
        "</div>" +
      "</div>" +
      '<div class="kpi-linha" style="margin:16px 0 4px">' +
        '<div><b class="conta" data-para="4200" data-prefixo="R$ ">R$ 4.200</b><span>comissão liberada</span></div>' +
        '<div><b class="conta" data-para="240">240</b><span>créditos SejaAP</span></div>' +
        "<div><b>2</b><span>vendas no mês</span></div>" +
      "</div>" +
      '<div class="rotulo">Oportunidade do dia</div>' +
      '<button class="card click" type="button" data-go="detalhe" style="display:flex;width:100%;text-align:left;align-items:center;gap:12px;padding:14px 16px;margin-bottom:0">' +
        '<div class="ico" style="width:38px;height:38px;border-radius:12px;background:var(--vermelho-claro);color:var(--vermelho);display:flex;align-items:center;justify-content:center;flex:none"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px"><path d="M13 3 5 13.5h5.5L11 21l8-10.5h-5.5z"/></svg></div>' +
        '<div style="min-width:0;flex:1"><b style="display:block;font-size:12.5px;font-weight:600">Casa em condomínio · redução de 8%</b><small style="font-size:11px;color:var(--tinta-suave)">Boa janela para fechar esta semana.</small></div>' +
        "<span style=\"color:var(--tinta-suave)\">→</span>" +
      "</button>" +
    "</div>" },

  { id: "vitrine", kind: "phone", tab: "vitrine",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Vitrine de imóveis", rotuloLista: "5 · Vitrine sincronizada", vip: null,
    html: '<div class="appbar"><div class="logo-app">CASA ELO <span>PARTNERS</span></div><span class="badge b-verde">sincronizado há 2 min</span></div>' +
    '<div class="px" style="padding-bottom:14px">' +
      '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/></svg>Buscar por bairro, tipo ou código</div>' +
      '<div style="margin-top:10px"><button class="chip" type="button" data-press aria-pressed="true">Exclusividades</button><button class="chip" type="button" data-press aria-pressed="false">Lançamentos</button><button class="chip" type="button" data-press aria-pressed="false">Redução</button></div>' +
      '<button class="card click" type="button" data-go="detalhe" style="display:block;width:100%;text-align:left;padding:0;overflow:hidden">' +
        '<div class="foto" style="border-radius:17px 17px 0 0">Casa em condomínio · Alphaville</div>' +
        '<div style="padding:12px 16px 14px">' +
          '<span class="badge b-verm">EXCLUSIVO</span> <span class="badge b-verde">−8% ESTA SEMANA</span>' +
          '<div class="h4" style="margin-top:6px;font-size:14px">Casa em condomínio · 4 suítes</div>' +
          '<div class="preco" style="margin-top:2px">R$ 1.850.000</div>' +
          '<div class="linha-mini"><span>4 quartos</span><span>3 vagas</span><span>320 m²</span></div>' +
        "</div>" +
      "</button>" +
      '<button class="card click" type="button" data-go="detalhe" style="display:block;width:100%;text-align:left;padding:0;overflow:hidden">' +
        '<div class="foto c2" style="border-radius:17px 17px 0 0">Apartamento alto padrão · Beira-mar</div>' +
        '<div style="padding:12px 16px 14px">' +
          '<span class="badge b-verm">LANÇAMENTO</span>' +
          '<div class="h4" style="margin-top:6px;font-size:14px">Apto 3 dormitórios · varanda gourmet</div>' +
          '<div class="preco" style="margin-top:2px">R$ 980.000</div>' +
          '<div class="linha-mini"><span>3 quartos</span><span>2 vagas</span><span>145 m²</span></div>' +
        "</div>" +
      "</button>" +
      '<button type="button" style="background:none;border:0;width:100%;text-align:center;font-family:inherit;font-size:12px;font-weight:600;color:var(--vermelho);padding:6px 0" data-aviso="No aplicativo, abre a lista completa com todos os imóveis disponíveis para parceiros.">Ver mais 12 exclusivos →</button>' +
    "</div>" },

  { id: "detalhe", kind: "phone", tab: "vitrine",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Detalhe do imóvel", rotuloLista: "6 · Detalhe do imóvel", 
    vip: "Gerência &amp; Diretoria<small>Canal VIP direto, sem intermediários</small>",
    html: '<div class="appbar" style="padding-bottom:0"><div class="logo-app">CASA ELO <span>PARTNERS</span></div><button class="icone-app" type="button" data-aviso="No aplicativo, volta para a vitrine." aria-label="Voltar">←</button></div>' +
    '<div class="px" style="padding-bottom:14px">' +
      '<div class="foto" style="margin-top:8px">Casa em condomínio · Alphaville</div>' +
      '<div style="margin-top:12px"><span class="badge b-verm">EXCLUSIVO</span> <span class="badge b-verde">−8% ESTA SEMANA</span></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-top:8px">' +
        '<div class="h4" style="min-width:0">Casa em condomínio · 4 suítes</div>' +
        '<div class="preco" style="white-space:nowrap">R$ 1.850.000</div>' +
      "</div>" +
      '<div class="linha-mini" style="justify-content:space-between;margin-top:6px"><span>4 quartos</span><span>5 banheiros</span><span>3 vagas</span><span>320 m²</span></div>' +
      '<div class="card" style="margin-top:14px">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline"><div style="font-size:12.5px;font-weight:600">Histórico de preço · 90 dias</div><span class="badge b-verde">−R$ 160 mil</span></div>' +
        '<svg class="linha-graf" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path class="linha" d="M2 6 22 8 42 9 62 17 80 20 98 24" pathLength="100"/></svg>' +
        '<div class="sub" style="font-size:11px">Caiu R$ 160 mil desde setembro — boa janela de negociação.</div>' +
      "</div>" +
      '<button class="botao" type="button" data-go="simulador" style="margin-top:2px">Simular financiamento</button>' +
      '<div style="display:flex;gap:8px;margin-top:8px">' +
        '<button class="botao ghost" type="button" style="margin-top:0;flex:1" data-aviso="No aplicativo, envia a ficha completa do imóvel para o seu cliente.">Compartilhar ficha</button>' +
        '<button class="botao ghost" type="button" style="margin-top:0;flex:0 0 auto" data-aviso="No aplicativo, salva o imóvel nos seus favoritos.">Favorito</button>' +
      "</div>" +
    "</div>" }
];
})();
