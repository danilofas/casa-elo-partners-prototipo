(function () {
  var I = window.CasaElo.icones;
  var CASA = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="rgba(255,255,255,.10)"/><circle cx="60" cy="60" r="40" fill="rgba(255,255,255,.16)"/><path d="M36 66 60 44l24 22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 62v22h36V62" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="73" r="4.5" fill="#fff"/></svg>';
  var CASA_MIN = '<svg class="marca-abertura" viewBox="0 0 120 120" aria-hidden="true"><path d="M36 66 60 44l24 22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 62v22h36V62" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="73" r="4.5" fill="#fff"/></svg>';
  var LOGO = function (esp) { return '<div style="font-weight:700;letter-spacing:2.5px;font-size:15px">CASA ELO <span style="opacity:.85;font-weight:500">' + (esp || "PARTNERS") + "</span></div>"; };

window.CasaEloTELAS = [

  { id: "boasvindas", kind: "phone", gate: true, tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Boas-vindas", rotuloLista: "1 · Boas-vindas (abertura)", vip: null,
    html: '<div class="hero hero-abertura">' +
      CASA_MIN +
      LOGO() +
      '<p class="tagline">Imóveis exclusivos, comissão em dia<br>e benefícios para resgatar.</p>' +
      '<button class="botao" type="button" style="background:#fff;color:var(--vermelho);max-width:200px;margin:24px auto 0" data-salvar="Abrindo…" data-go="inicio">Começar agora</button>' +
      '<button type="button" style="background:none;border:0;color:inherit;font-family:inherit;font-size:11px;opacity:.8;margin-top:14px" data-go="convite">Já é parceiro? <b>Entrar com convite</b></button>' +
    "</div>" },

  { id: "login", kind: "phone", gate: true, tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Entrar no app", rotuloLista: "2 · Entrar no app (login)", vip: null,
    html: '<div class="hero" style="flex:none;height:auto;min-height:190px;justify-content:center;padding-top:26px;padding-bottom:42px">' +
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
        '<div class="sub" style="text-align:center;margin-top:10px">Esqueceu a senha?<br><b>Falar com a Gerência</b></div>' +
      "</div>" +
      '<button class="card click" type="button" data-go="convite" style="display:block;width:100%;text-align:left;padding:12px 14px 13px">' +
        '<div class="item-topo"><span class="ico-topo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10a2 2 0 0 0 0 4v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3a2 2 0 0 1 0-4V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"/><path d="M13 5v2m0 3v2m0 3v2" stroke-dasharray="0.1 4"/></svg></span><span style="color:var(--tinta-suave)">→</span></div>' +
        '<b style="display:block;font-size:12.5px;font-weight:600">Recebeu um convite?</b>' +
        '<small style="display:block;font-size:11px;color:var(--tinta-suave);margin-top:2px;line-height:1.45">Entrar com o código privado da gerência.</small>' +
      "</button>" +
    "</div>" },

  { id: "recuperar", kind: "phone", gate: true, tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Recuperar acesso", rotuloLista: "3 · Recuperar acesso (senha)", vip: null,
    html: '<div class="hero" style="flex:none;height:auto;min-height:150px;justify-content:center;padding-top:24px;padding-bottom:34px">' +
      '<div class="arte-curta" style="display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="width:56px;height:56px"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="18.2" cy="6.2" r="3.4" fill="#C8102E" stroke="#fff" stroke-width="1.4"/><path d="m16.6 6.3 1.2 1.2 2-2.2" stroke="#fff" stroke-width="1.3"/></svg></div>' +
      '<div class="selo">RECUPERAÇÃO DE ACESSO</div>' +
      LOGO() +
      '<p style="font-size:11px;opacity:.88;margin-top:8px;line-height:1.6">Perdeu a senha? Enviamos um código para o seu e-mail e celular.</p>' +
    "</div>" +
    '<div class="px" style="margin-top:-22px;position:relative;z-index:2;padding-bottom:14px">' +
      '<div class="card" style="box-shadow:0 12px 28px rgba(33,27,25,.14)">' +
        '<div class="h4">Recuperar acesso</div>' +
        '<div class="sub">Confirme seu e-mail cadastrado para receber o código.</div>' +
        '<div class="campo" style="margin-top:12px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg><b>marcos@corretor.com.br</b></div>' +
        '<button class="botao ghost" type="button" style="margin-top:10px" data-aviso="No aplicativo, o código de verificação chega por e-mail e SMS em instantes.">Enviar código de verificação</button>' +
        '<div class="campo" style="margin-top:10px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none"/></svg><b>Código · 4 8 2 6</b></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg><b>Nova senha · ••••••••</b></div>' +
        '<button class="botao" type="button" data-salvar="Redefinindo…" data-go="login">Redefinir senha</button>' +
        '<div class="sub" style="text-align:center;margin-top:10px">Sem acesso ao e-mail?<br><b>Falar com a Gerência</b></div>' +
      "</div>" +
    "</div>" },

  { id: "convite", kind: "phone", gate: true, tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Convite privado", rotuloLista: "4 · Convite privado (código + QR)", vip: null,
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
    title: "Início", rotuloLista: "5 · Início (meta do mês)",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: '<div class="appbar"><div class="logo-app">CASA ELO <span>PARTNERS</span></div><button class="icone-app" type="button" data-aviso="No aplicativo, abre as notificações do corretor." aria-label="Notificações">' + I.sino + '<i class="ping-dot"></i></button></div>' +
    '<div class="px">' +
      '<div style="display:flex;align-items:center;gap:12px;margin-top:2px;margin-bottom:12px">' +
        '<div class="avatar">MV</div>' +
        '<div style="min-width:0"><div class="h4">Marcos Vieira</div><div class="sub" style="font-size:11px"><b style="color:#8F6620;font-weight:600">OURO</b> · Região Sul</div></div>' +
      "</div>" +
      '<div class="card" style="display:flex;gap:16px;align-items:center;padding:16px;margin-bottom:12px">' +
        '<div class="anel-wrap">' +
          '<svg class="anel" viewBox="0 0 42 42" aria-hidden="true"><circle class="fundo" cx="21" cy="21" r="15.9" pathLength="100"/><circle class="prog" cx="21" cy="21" r="15.9" pathLength="100" style="--w:62"/></svg>' +
          '<div class="anel-rotulo"><b>62%</b><span>da meta</span></div>' +
        "</div>" +
        '<div style="min-width:0;flex:1">' +
          '<div class="sub" style="font-size:11px">Comissão de novembro</div>' +
          '<div class="num-hero conta" data-para="12400" data-prefixo="R$ ">R$ 12.400</div>' +
          '<div class="nota-fina" style="margin-top:3px">meta R$ 20.000</div>' +
        "</div>" +
      "</div>" +
      '<div class="kpi-linha" style="margin:0 0 0">' +
        '<div><b class="conta" data-para="4200" data-prefixo="R$ ">R$ 4.200</b><span>liberada</span></div>' +
        '<div><b class="conta" data-para="240">240</b><span>pontos de benefícios</span></div>' +
        "<div><b>2</b><span>vendas</span></div>" +
      "</div>" +
      '<div style="display:flex;gap:8px;margin-top:14px">' +
        '<button class="botao ghost" type="button" style="margin-top:0;width:auto;flex:1 1 0;min-width:0;padding:10px 8px;font-size:11px" data-go="aluguel">+ Imóvel p/ aluguel</button>' +
        '<button class="botao ghost" type="button" style="margin-top:0;width:auto;flex:1 1 0;min-width:0;padding:10px 8px;font-size:11px" data-go="oportunidade">+ Abrir oportunidade</button>' +
      "</div>" +
      '<div class="rotulo" style="margin:16px 0 6px">Oportunidade de hoje</div>' +
      '<button class="card click destaque" type="button" data-go="detalhe" style="display:block;width:100%;text-align:left;padding:12px 14px 13px;margin-bottom:0">' +
        '<div class="item-topo"><span class="ico-topo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3 5 13.5h5.5L11 21l8-10.5h-5.5z"/></svg></span><span style="color:var(--vermelho);font-weight:700">→</span></div>' +
        '<b style="display:block;font-size:12.5px;font-weight:600">Casa em condomínio</b>' +
        '<small style="display:block;font-size:11px;color:var(--tinta-suave);margin-top:2px;line-height:1.45">Alphaville · -8%</small>' +
      "</button>" +
    "</div>" },

  { id: "vitrine", kind: "phone", tab: "vitrine",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Vitrine de imóveis", rotuloLista: "6 · Vitrine sincronizada", vip: null,
    html: '<div class="appbar"><div class="logo-app">CASA ELO <span>PARTNERS</span></div><span class="badge b-verde">sincronizado há 2 min</span></div>' +
    '<div class="px" style="padding-bottom:14px">' +
      '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/></svg>Buscar por bairro, tipo ou código</div>' +
      '<div class="sub" style="font-size:10.5px;margin-top:6px;display:flex;align-items:flex-start;gap:6px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;flex:none;margin-top:1px"><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/><circle cx="12" cy="12" r="4.5"/></svg><span>Busca inteligente: escreva <b>apto 3 quartos beira-mar até 1 mi</b> e o app entende e filtra.</span></div>' +
      '<div style="margin-top:10px"><button class="chip" type="button" data-press aria-pressed="true">Exclusividades</button><button class="chip" type="button" data-press aria-pressed="false">Lançamentos</button><button class="chip" type="button" data-press aria-pressed="false">Redução</button><button class="chip" type="button" data-press aria-pressed="false">De parceiros</button></div>' +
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
      '<button class="card click" type="button" data-aviso="No aplicativo, abre o detalhe do imóvel compartilhado por outro parceiro, com os dados do anunciante." style="display:block;width:100%;text-align:left;padding:0;overflow:hidden">' +
        '<div class="foto c2" style="border-radius:17px 17px 0 0;background:linear-gradient(135deg,#CDB4A0,#8C6A55)">Cobertura Centro · carteira de parceiro</div>' +
        '<div style="padding:12px 16px 14px">' +
          '<span class="badge b-ouro">IMÓVEL DE PARCEIRO</span>' +
          '<div class="h4" style="margin-top:6px;font-size:14px">Cobertura 2 pavimentos · Centro</div>' +
          '<div class="preco" style="margin-top:2px">R$ 2.390.000</div>' +
          '<div class="linha-mini"><span>4 quartos</span><span>4 vagas</span><span>anunciado por R. Nunes</span></div>' +
        "</div>" +
      "</button>" +
      '<div class="sub" style="font-size:10.5px;margin-top:8px">Imóveis da carteira de parceiros, quando autorizados, aparecem aqui com a etiqueta dourada.</div>' +
      '<button type="button" style="background:none;border:0;width:100%;text-align:center;font-family:inherit;font-size:12px;font-weight:600;color:var(--vermelho);padding:6px 0" data-aviso="No aplicativo, abre a lista completa com todos os imóveis disponíveis para parceiros.">Ver mais 12 exclusivos →</button>' +
    "</div>" },

  { id: "detalhe", kind: "phone", tab: "vitrine",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Detalhe do imóvel", rotuloLista: "7 · Detalhe do imóvel",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: '<div class="appbar" style="justify-content:flex-start;gap:10px"><button class="icone-app" type="button" data-aviso="No aplicativo, volta para a vitrine." aria-label="Voltar">←</button><div class="logo-app">CASA ELO <span>PARTNERS</span></div></div>' +
    '<div class="px">' +
      '<div class="foto" style="margin-top:8px">Casa em condomínio · Alphaville</div>' +
      '<div style="margin-top:12px"><span class="badge b-verm">EXCLUSIVO</span> <span class="badge b-verde">−8% ESTA SEMANA</span></div>' +
      '<div class="h4" style="margin-top:8px">Casa em condomínio · 4 suítes</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-top:2px"><div class="preco">R$ 1.850.000</div></div>' +
      '<div class="linha-mini" style="justify-content:space-between;margin-top:6px"><span>4 quartos</span><span>5 banheiros</span><span>3 vagas</span><span>320 m²</span></div>' +
      '<button class="botao" type="button" data-go="financiamento" style="margin-top:16px">Financiamento com correspondente</button>' +
      '<div style="display:flex;gap:8px;margin-top:8px">' +
        '<button class="botao ghost" type="button" style="margin-top:0;width:auto;flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:7px" data-aviso="No aplicativo, envia a ficha completa do imóvel para o seu cliente."><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;flex:none"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/></svg>Compartilhar ficha</button>' +
        '<button class="botao ghost" type="button" style="margin-top:0;width:auto;flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:7px" data-aviso="No aplicativo, salva o imóvel nos seus favoritos."><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;flex:none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>Favorito</button>' +
      "</div>" +
    "</div>" }
];
})();
