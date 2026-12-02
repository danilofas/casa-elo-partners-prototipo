(function () {
  var I = window.CasaElo.icones;
  var LOGO = '<div style="font-weight:700;letter-spacing:2px;font-size:14px;color:#fff">CASA ELO <span style="opacity:.85;font-weight:500">PARTNERS</span></div>';

  function menuWeb(atual) {
    var itens = [
      { id: "visao", rotulo: "Visão geral" },
      { id: "parceiros", rotulo: "Corretores parceiros" },
      { id: "leads", rotulo: "Leads VIP" },
      { id: "oportunidades", rotulo: "Oportunidades dos parceiros" },
      { aviso: "No aplicativo final, este módulo mostra os imóveis e exclusividades da vitrine sincronizada.", rotulo: "Imóveis & exclusividades" },
      { id: "comissoes", rotulo: "Comissões e repasses" },
      { id: "sejaap", rotulo: "Benefícios · pontos" },
      { id: "notifica", rotulo: "Enviar notificação" },
      { id: "smtx", rotulo: "Sincronização SMTX" },
      { id: "equipe", rotulo: "Equipe admin" },
      { id: "motivos", rotulo: "Motivos de desativação" },
      { id: "politicas", rotulo: "Políticas de uso" },
      { id: "config", rotulo: "Configurações" }
    ];
    return '<div class="menu" role="navigation" aria-label="Menu do painel">' +
      '<div class="menu-marca">CASA ELO <span>PARTNERS</span></div>' +
      itens.map(function (it) {
        return '<div' + (it.id ? ' role="button" tabindex="0" data-go="' + it.id + '"' : ' data-aviso="' + it.aviso + '"') + (it.id === atual ? ' class="on"' : "") + ">" + it.rotulo + "</div>";
      }).join("") +
      '<div class="menu-nota">Acesso restrito à gerência e à diretoria.</div>' +
      "</div>";
  }

window.CasaEloTELAS_WEB = [

  { id: "web-login", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Entrada do painel", rotuloLista: "20 · Entrada do painel (login web)", vip: null,
    html: '<div class="entrada">' +
      '<div class="entrada-esq">' +
        '<div class="selo" style="display:inline-block;background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.3);border-radius:99px;padding:4px 12px;font-size:9.5px;font-weight:600;letter-spacing:1.6px;margin-bottom:12px;align-self:flex-start">PAINEL DA LIDERANÇA</div>' +
        LOGO +
        '<p style="font-size:12px;opacity:.9;margin-top:10px;line-height:1.65">Acompanhe parceiros, leads VIP, vendas e repasses em tempo real.</p>' +
        '<div class="prova" style="text-align:left">' +
          "<div><b>38</b>parceiros ativos</div>" +
          "<div><b>R$ 4,2 mi</b>vendas no mês</div>" +
          "<div><b>97%</b>repasses em dia</div>" +
        "</div>" +
      "</div>" +
      '<div class="entrada-dir">' +
        '<div class="h4" style="font-size:17px">Entrar no painel</div>' +
        '<div class="sub">Use o acesso da liderança Casa Elo.</div>' +
        '<div class="campo-web"><span>lideranca@casaelo.com.br</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;color:var(--verde)"><path d="m4.5 12.5 5 5 10-11"/></svg></div>' +
        '<div class="campo-web"><span>••••••••••</span><span class="sub" style="font-size:10.5px">oculta</span></div>' +
        '<button class="botao tinta" type="button" data-salvar="Verificando…" data-go="visao">Entrar no painel</button>' +
        '<div class="sub" style="margin-top:12px;display:flex;align-items:center;gap:6px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px;flex:none"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>Dupla verificação por SMS em todo acesso.</div>' +
      "</div>" +
    "</div>" },

  { id: "visao", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Visão geral", rotuloLista: "21 · Visão geral", vip: null,
    html: '<div class="corpo">' +
      menuWeb("visao") +
      '<div class="conteudo">' +
        '<div class="h4" style="font-size:19px">Visão geral · novembro</div>' +
        '<div class="sub" style="margin-top:10px">38 parceiros ativos · 24 leads VIP hoje</div>' +
        '<div style="display:flex;gap:46px;align-items:stretch;margin-top:30px">' +
          '<div style="flex:1.6;min-width:0">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><div style="font-size:13px;font-weight:600">Vendas por mês</div><div class="filtro" style="margin-bottom:0"><button class="chip" type="button" data-press aria-pressed="true">Mês atual</button><button class="chip" type="button" data-press aria-pressed="false">6 meses</button><button class="chip" type="button" data-press aria-pressed="false">2026</button></div></div>' +
            '<div style="margin-top:12px;display:flex;align-items:baseline;gap:10px"><span style="font-size:30px;font-weight:700;color:var(--vermelho);letter-spacing:-.5px;font-variant-numeric:tabular-nums">R$ 4,2 mi</span><span class="sub">em novembro</span></div>' +
            '<svg class="linha-graf" viewBox="0 0 100 34" preserveAspectRatio="none" style="height:252px;margin-top:20px" aria-hidden="true">' +
              '<line x1="0" y1="7" x2="100" y2="7" stroke="#ECE6E1" stroke-width="0.2"/>' +
              '<line x1="0" y1="16" x2="100" y2="16" stroke="#ECE6E1" stroke-width="0.2"/>' +
              '<line x1="0" y1="25" x2="100" y2="25" stroke="#ECE6E1" stroke-width="0.2"/>' +
              '<path class="linha" d="M2 28 20 24 40 26 58 16 78 18 98 6" pathLength="100"/>' +
              '<circle cx="98" cy="6" r="1.8" fill="#C8102E" stroke="#fff" stroke-width="0.6"/>' +
            '</svg>' +
            '<div class="linha-mini" style="justify-content:space-between;margin-top:10px"><span>jun</span><span>jul</span><span>ago</span><span>set</span><span>out</span><span>nov</span></div>' +
          "</div>" +
          '<div style="flex:1;min-width:0;display:flex;flex-direction:column">' +
            '<div style="font-size:13px;font-weight:600">Vendas por cidade</div>' +
            '<div class="rank" style="margin-top:20px">' +
              '<div class="destaque"><span class="nome">Porto Alegre</span><span class="trilho"><i style="--w:88%"></i></span><span class="val">R$ 1,4 mi</span></div>' +
              '<div><span class="nome">Caxias do Sul</span><span class="trilho"><i style="--w:74%"></i></span><span class="val">R$ 1,2 mi</span></div>' +
              '<div><span class="nome">Canoas</span><span class="trilho"><i style="--w:64%"></i></span><span class="val">R$ 0,9 mi</span></div>' +
              '<div><span class="nome">Pelotas</span><span class="trilho"><i style="--w:52%"></i></span><span class="val">R$ 0,7 mi</span></div>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="nota-fina" style="margin-top:auto;padding-top:22px">Dados de demonstração · 27 nov, 14:02</div>' +
      "</div>" +
    "</div>" },

  { id: "parceiros", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Corretores parceiros", rotuloLista: "22 · Corretores parceiros", vip: null,
    html: '<div class="corpo">' +
      menuWeb("parceiros") +
      '<div class="conteudo">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><div><div class="h4" style="font-size:17px">Corretores parceiros</div><div class="sub">38 ativos · 12 em capacitação · 4 em análise</div></div><button class="botao" type="button" style="width:auto;margin-top:0;padding:0 18px" data-aviso="No painel final, abre o formulário para convidar um novo parceiro.">+ Convidar parceiro</button></div>' +
        '<div style="display:flex;gap:10px;margin-top:16px;align-items:flex-start"><div class="campo-web" style="flex:1;max-width:340px;margin-top:0"><span>Buscar por nome, cidade ou CRECI</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" style="width:15px;height:15px;flex:none"><circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/></svg></div></div>' +
        '<div class="filtro" style="margin-top:12px"><button class="chip" type="button" data-press aria-pressed="true">Todos</button><button class="chip" type="button" data-press aria-pressed="false">Ativos</button><button class="chip" type="button" data-press aria-pressed="false">Ouro</button><button class="chip" type="button" data-press aria-pressed="false">Prata</button><button class="chip" type="button" data-press aria-pressed="false">Bronze</button><button class="chip" type="button" data-press aria-pressed="false">Em análise</button></div>' +
        '<table>' +
          '<tr><th>Parceiro</th><th>Categoria</th><th>Vendas totais</th><th>Status</th></tr>' +
          '<tr data-go="web-corretor"><td><b style="font-weight:600">Marcos Vieira</b></td><td><span class="badge b-ouro">Ouro</span></td><td>5 · R$ 6,2 mi</td><td><span class="badge b-verde">Ativo</span></td></tr>' +
          '<tr data-go="web-corretor"><td><b style="font-weight:600">Juliana Prado</b></td><td><span class="badge b-prata">Prata</span></td><td>3 · R$ 2,1 mi</td><td><span class="badge b-verde">Ativo</span></td></tr>' +
          '<tr data-go="web-corretor"><td><b style="font-weight:600">Rafael Nunes</b></td><td><span class="badge b-bronze">Bronze</span></td><td>1 · R$ 480 mil</td><td><span class="badge b-ouro">Em capacitação</span></td></tr>' +
          '<tr data-go="web-corretor"><td><b style="font-weight:600">Camila Torres</b></td><td><span class="badge b-bronze">Bronze</span></td><td>—</td><td><span class="badge b-neutro">Em análise</span></td></tr>' +
        "</table>" +
        '<div class="sub" style="margin-top:16px;display:flex;align-items:center;gap:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;color:var(--vermelho);flex:none"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/></svg><span><b style="color:var(--tinta);font-weight:600">Clique no cadastro</b> para abrir a vida do corretor na plataforma: dados completos, imóveis e extrato financeiro.</span></div>' +
      "</div>" +
    "</div>" },

  { id: "leads", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Leads VIP", rotuloLista: "23 · Leads VIP", vip: null,
    html: '<div class="corpo">' +
      menuWeb("leads") +
      '<div class="conteudo">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><div><div class="h4" style="font-size:17px">Leads VIP · hoje</div><div class="sub">Cada lead abre conversa direta no WhatsApp da liderança.</div></div><button class="botao ghost" type="button" style="width:auto;margin-top:0;padding:0 18px" data-aviso="No painel final, exporta os leads do dia em planilha."><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;vertical-align:-2px;margin-right:5px"><path d="M12 4v12m0 0-4.5-4.5M12 16l4.5-4.5"/><path d="M4.5 20h15"/></svg>Exportar leads do dia</button></div>' +
        '<div class="kpi-linha" style="margin:16px 0 6px">' +
          "<div><b>11</b><span>novos hoje</span></div>" +
          "<div><b>8</b><span>em conversa</span></div>" +
          "<div><b>5</b><span>visitas marcadas</span></div>" +
        "</div>" +
        '<div class="card" style="margin-top:14px;margin-bottom:0;padding:4px 16px">' +
          '<div class="lista">' +
            '<div><div class="ico" style="background:var(--vermelho-claro);color:var(--vermelho);font-weight:700;font-size:12px">IN</div><div class="txt"><b>Investidor · Porto Alegre</b><small>Casa Alphaville · R$ 1,85 mi · pedido: visita com exclusividade</small></div><span class="badge b-verm">GERÊNCIA</span></div>' +
            '<div><div class="ico">FA</div><div class="txt"><b>Família · buscando 3 dormitórios</b><small>Apto beira-mar · R$ 980 mil · financiamento em análise</small></div><span class="badge b-verm">DIRETORIA</span></div>' +
            '<div><div class="ico">SR</div><div class="txt"><b>Casal · segunda residência</b><small>Cobertura Centro · R$ 2,39 mi · quer comparar 2 opções</small></div><span class="badge b-verm">GERÊNCIA</span></div>' +
          "</div>" +
        "</div>" +
      "</div>" +
    "</div>" },

  { id: "oportunidades", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Oportunidades dos parceiros", rotuloLista: "24 · Oportunidades dos parceiros", vip: null,
    html: '<div class="corpo">' +
      menuWeb("oportunidades") +
      '<div class="conteudo">' +
        '<div class="h4" style="font-size:17px">Oportunidades dos parceiros</div>' +
        '<div class="sub">O que o parceiro abre no aplicativo cai aqui para a gerência analisar e agir fora da plataforma.</div>' +
        '<div class="kpi-linha" style="margin:18px 0 20px">' +
          "<div><b>6</b><span>em análise</span></div>" +
          "<div><b>2</b><span>respostas hoje</span></div>" +
          "<div><b>4</b><span>com arquivo anexado</span></div>" +
        "</div>" +
        '<table>' +
          '<tr><th>Parceiro</th><th>Oportunidade</th><th>Anexo</th><th>Data</th><th>Status</th></tr>' +
          '<tr><td><b style="font-weight:600">Marcos Vieira</b></td><td>Cliente busca apto 3 dorm. Moinhos até R$ 1,5 mi</td><td>PDF · conversa</td><td>01/12</td><td><span class="badge b-ouro">Em análise</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Juliana Prado</b></td><td>Comprador pronto para cobertura no Centro</td><td>—</td><td>30/11</td><td><span class="badge b-ouro">Em análise</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Rafael Nunes</b></td><td>Investidor procura terreno na Zona Sul</td><td>Fotos</td><td>28/11</td><td><span class="badge b-verde">Atendida</span></td></tr>' +
        "</table>" +
        '<div class="sub" style="margin-top:16px;display:flex;align-items:center;gap:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;color:var(--vermelho);flex:none"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-5 4z"/></svg><span><b style="color:var(--tinta);font-weight:600">Privacidade:</b> a oportunidade chega com os dados do parceiro — o cliente dele nunca é exposto na plataforma.</span></div>' +
      "</div>" +
    "</div>" },

  { id: "comissoes", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Comissões e repasses", rotuloLista: "25 · Comissões e repasses", vip: null,
    html: '<div class="corpo">' +
      menuWeb("comissoes") +
      '<div class="conteudo">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px"><div><div class="h4" style="font-size:17px">Comissões e repasses</div><div class="sub">Transparência total: o parceiro vê o mesmo extrato no aplicativo.</div></div><button class="botao" type="button" style="width:auto;margin-top:0;padding:0 18px" data-aviso="No painel final, abre o formulário para lançar uma nova comissão para um parceiro.">+ Incluir nova comissão</button></div>' +
        '<div class="kpi-linha" style="margin:18px 0 16px">' +
          "<div><b>R$ 214 mil</b><span>a repassar</span></div>" +
          "<div><b>R$ 180 mil</b><span>repassado no mês</span></div>" +
          "<div><b>05/12</b><span>próximo repasse</span></div>" +
          "<div><b>97%</b><span>em dia</span></div>" +
        "</div>" +
        '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><div class="campo-web" style="flex:1;min-width:240px;max-width:340px;margin-top:0"><span>Buscar por parceiro, imóvel ou valor</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" style="width:15px;height:15px;flex:none"><circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/></svg></div><div class="filtro" style="margin-bottom:0"><button class="chip" type="button" data-press aria-pressed="true">Todas</button><button class="chip" type="button" data-press aria-pressed="false">Agendadas</button><button class="chip" type="button" data-press aria-pressed="false">Pagas</button></div></div>' +
        '<table style="margin-top:14px">' +
          '<tr><th>Parceiro</th><th>Origem</th><th>Valor</th><th>Data</th><th>Status</th></tr>' +
          '<tr><td><b style="font-weight:600">Marcos Vieira</b></td><td>Venda Jardim Europa</td><td>R$ 4.200</td><td>05/12</td><td><span class="badge b-ouro">Agendado</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Juliana Prado</b></td><td>Venda Beira-mar</td><td>R$ 3.150</td><td>05/12</td><td><span class="badge b-ouro">Agendado</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Marcos Vieira</b></td><td>Venda Centro</td><td>R$ 8.150</td><td>02/11</td><td><span class="badge b-verde">Pago</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Juliana Prado</b></td><td>Venda Menino Deus</td><td>R$ 2.400</td><td>26/10</td><td><span class="badge b-verde">Pago</span></td></tr>' +
        "</table>" +
        '<div class="sub" style="margin-top:14px">As comissões mais recentes aparecem no topo.</div>' +
      "</div>" +
    "</div>" },

  { id: "sejaap", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Benefícios · pontos", rotuloLista: "26 · Benefícios · pontos", vip: null,
    html: '<div class="corpo">' +
      menuWeb("sejaap") +
      '<div class="conteudo">' +
        '<div class="h4" style="font-size:17px">Benefícios · pontos como recompensa</div>' +
        '<div class="sub">Cada venda aprovada rende pontos que o corretor troca por benefícios.</div>' +
        '<div class="kpi-linha" style="margin:18px 0 20px">' +
          "<div><b class=\"conta\" data-para=\"2640\">2.640</b><span>pontos distribuídos</span></div>" +
          "<div><b class=\"conta\" data-para=\"3\">3</b><span>benefícios no catálogo</span></div>" +
          "<div><b class=\"conta\" data-para=\"31\">31</b><span>resgates realizados</span></div>" +
        "</div>" +
        '<div class="abas" role="tablist" aria-label="Seções de benefícios">' +
          '<button type="button" data-aba="ben" aria-pressed="true">Benefícios do catálogo</button>' +
          '<button type="button" data-aba="res" aria-pressed="false">Resgates</button>' +
        '</div>' +
        '<div class="aba" data-aba="ben">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><div class="rotulo" style="margin:0">Catálogo · disponível para resgate no app</div><button class="botao" type="button" style="width:auto;margin-top:0;padding:0 18px" data-aviso="No painel final, abre o formulário para cadastrar um benefício novo (nome, parceiro e pontos).">+ Novo benefício</button></div>' +
          '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px"><div class="campo-web" style="flex:1;min-width:240px;max-width:340px;margin-top:0"><span>Buscar benefício ou parceiro</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" style="width:15px;height:15px;flex:none"><circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/></svg></div><div class="filtro" style="margin-bottom:0"><button class="chip" type="button" data-press aria-pressed="true">Todos</button><button class="chip" type="button" data-press aria-pressed="false">Cursos</button><button class="chip" type="button" data-press aria-pressed="false">Consultas</button></div></div>' +
          '<table style="margin-top:14px">' +
            '<tr><th>Benefício</th><th>Parceiro / tipo</th><th>Pontos</th><th>Status</th><th>Ações</th></tr>' +
            '<tr><td><b style="font-weight:600">Curso Tráfego Imobiliário</b></td><td>Curso · Parceiro Academy</td><td>120</td><td><span class="badge b-verde">Ativo</span></td><td><button class="chip" type="button" style="margin:0" data-aviso="No painel final, abre a edição do benefício: nome, parceiro e pontos.">Editar</button></td></tr>' +
            '<tr><td><b style="font-weight:600">Consulta jurídica de contratos</b></td><td>Consulta · Retaguarda jurídica</td><td>80</td><td><span class="badge b-verde">Ativo</span></td><td><button class="chip" type="button" style="margin:0" data-aviso="No painel final, abre a edição do benefício: nome, parceiro e pontos.">Editar</button></td></tr>' +
            '<tr><td><b style="font-weight:600">Curso Negociação Avançada</b></td><td>Curso · Capacitação parceiros</td><td>150</td><td><span class="badge b-verde">Ativo</span></td><td><button class="chip" type="button" style="margin:0" data-aviso="No painel final, abre a edição do benefício: nome, parceiro e pontos.">Editar</button></td></tr>' +
          "</table>" +
          '<div class="sub" style="margin-top:16px;display:flex;align-items:center;gap:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;color:var(--vermelho);flex:none"><rect x="4" y="8.5" width="16" height="4" rx="1"/><path d="M6.5 12.5V20h11v-7.5"/><path d="M12 8.5V20"/><path d="M12 8.5c-1.8 0-4.5-.8-4.5-2.7C7.5 4.6 8.7 4 9.7 4c1.6 0 2.3 2.6 2.3 4.5z"/><path d="M12 8.5c1.8 0 4.5-.8 4.5-2.7C16.5 4.6 15.3 4 14.3 4c-1.6 0-2.3 2.6-2.3 4.5z"/></svg><span><b style="color:var(--tinta);font-weight:600">Catálogo flexível:</b> qualquer parceiro ou tipo de benefício pode ser cadastrado e aparece no app para resgate.</span></div>' +
        '</div>' +
        '<div class="aba" data-aba="res" hidden>' +
          '<div class="rotulo" style="margin-top:16px">Resgates feitos pelos parceiros</div>' +
          '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:10px"><div class="campo-web" style="flex:1;min-width:240px;max-width:340px;margin-top:0"><span>Buscar por corretor ou benefício</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" style="width:15px;height:15px;flex:none"><circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/></svg></div><div class="filtro" style="margin-bottom:0"><button class="chip" type="button" data-press aria-pressed="true">Todos</button><button class="chip" type="button" data-press aria-pressed="false">Voucher enviado</button><button class="chip" type="button" data-press aria-pressed="false">Agendados</button><button class="chip" type="button" data-press aria-pressed="false">Concluídos</button></div></div>' +
          '<table style="margin-top:14px">' +
            '<tr><th>Corretor</th><th>Benefício</th><th>Pontos</th><th>Data</th><th>Status</th></tr>' +
            '<tr><td><b style="font-weight:600">Marcos Vieira</b></td><td>Curso Tráfego Imobiliário</td><td>− 120</td><td>18/11</td><td><span class="badge b-ouro">Voucher enviado</span></td></tr>' +
            '<tr><td><b style="font-weight:600">Juliana Prado</b></td><td>Consulta jurídica de contratos</td><td>− 80</td><td>02/11</td><td><span class="badge b-verde">Agendado</span></td></tr>' +
            '<tr><td><b style="font-weight:600">Marcos Vieira</b></td><td>Curso Negociação Avançada</td><td>− 150</td><td>26/10</td><td><span class="badge b-verde">Concluído</span></td></tr>' +
          "</table>" +
          '<div class="sub" style="margin-top:14px">Os resgates mais recentes aparecem no topo.</div>' +
        '</div>' +
      "</div>" +
    "</div>" },

  { id: "web-corretor", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Ficha do corretor", rotuloLista: "27 · Ficha do corretor (vida na plataforma)", vip: null,
    html: '<div class="corpo">' +
      menuWeb("parceiros") +
      '<div class="conteudo">' +
        '<button class="botao ghost" type="button" style="width:auto;margin-top:0;align-self:flex-start;padding:0 16px" data-go="parceiros">← Voltar aos corretores</button>' +
        '<div style="display:flex;align-items:center;gap:14px;margin-top:16px"><div class="avatar">MV</div><div style="min-width:0"><div class="h4" style="font-size:17px">Marcos Vieira</div><div class="sub">Parceiro desde março · Porto Alegre · CRECI ativo</div></div><span class="badge b-ouro">Categoria Ouro</span><span class="badge b-verde">Ativo</span></div>' +
        '<div class="abas" role="tablist" aria-label="Ficha do corretor">' +
          '<button type="button" data-aba="dados" aria-pressed="true">Dados cadastrais</button>' +
          '<button type="button" data-aba="imov" aria-pressed="false">Imóveis cadastrados</button>' +
          '<button type="button" data-aba="extr" aria-pressed="false">Extrato financeiro</button>' +
        '</div>' +
        '<div class="aba" data-aba="dados">' +
          '<div class="card" style="margin-top:16px;margin-bottom:0;max-width:620px">' +
            '<div class="status-linha"><span>E-mail</span><b>marcos@corretor.com.br</b></div>' +
            '<div class="status-linha"><span>Telefone</span><b>(51) 98123-4567</b></div>' +
            '<div class="status-linha"><span>Cidade de atuação</span><b>Porto Alegre</b></div>' +
            '<div class="status-linha"><span>CRECI</span><b>RS-27.481-F</b></div>' +
            '<div class="status-linha"><span>Instagram</span><b>@marcos.corretor</b></div>' +
            '<div class="status-linha"><span>Categoria</span><b><span class="badge b-ouro">Ouro</span></b></div>' +
            '<div class="status-linha"><span>Vendas totais como parceiro</span><b>5 · R$ 6,2 mi</b></div>' +
            '<div class="status-linha"><span>Pontos de benefícios</span><b>240</b></div>' +
            '<div class="status-linha" style="border-bottom:0"><span>Indicações feitas</span><b>2 em análise</b></div>' +
          '</div>' +
        '</div>' +
        '<div class="aba" data-aba="imov" hidden>' +
          '<table style="margin-top:16px">' +
            '<tr><th>Imóvel</th><th>Valor</th><th>Situação</th></tr>' +
            '<tr><td><b style="font-weight:600">Casa 3 dormitórios · Passo da Areia</b></td><td>R$ 620.000</td><td><span class="badge b-verde">À venda · na vitrine</span></td></tr>' +
            '<tr><td><b style="font-weight:600">Apartamento 2 dormitórios · Menino Deus</b></td><td>R$ 450.000</td><td><span class="badge b-neutro">Em aprovação</span></td></tr>' +
            '<tr><td><b style="font-weight:600">Casa · Jardim Europa</b></td><td>R$ 1.120.000</td><td><span class="badge b-ouro">Vendido em 27/11</span></td></tr>' +
            '<tr><td><b style="font-weight:600">Cobertura 2 pavimentos · Centro</b></td><td>R$ 2.390.000</td><td><span class="badge b-ouro">Vendido em 02/11</span></td></tr>' +
          "</table>" +
          '<div class="sub" style="margin-top:14px">4 imóveis cadastrados · 2 vendidos pela vitrine do programa.</div>' +
        '</div>' +
        '<div class="aba" data-aba="extr" hidden>' +
          '<div class="card destaque" style="margin-top:16px;display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:620px">' +
            '<div><div class="sub">Comissões geradas</div><div class="preco" style="font-size:24px">R$ 12.350</div></div>' +
            '<span class="badge b-verm" style="text-align:right">2 vendas<br>aprovadas</span>' +
          '</div>' +
          '<table style="margin-top:14px">' +
            '<tr><th>Data</th><th>Origem</th><th>Valor</th><th>Situação</th></tr>' +
            '<tr><td>27/11</td><td>Comissão · venda Jardim Europa</td><td>R$ 4.200</td><td><span class="badge b-ouro">Agendado</span></td></tr>' +
            '<tr><td>02/11</td><td>Comissão · venda Centro</td><td>R$ 8.150</td><td><span class="badge b-verde">Pago</span></td></tr>' +
            '<tr><td>12/11</td><td>Adiantamento de comissão</td><td>− R$ 1.000</td><td><span class="badge b-neutro">Desconta na próxima</span></td></tr>' +
          "</table>" +
          '<div class="sub" style="margin-top:14px">O corretor vê este mesmo extrato no aplicativo.</div>' +
        '</div>' +
      "</div>" +
    "</div>" },

  { id: "notifica", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Enviar notificação", rotuloLista: "28 · Enviar notificação", vip: null,
    html: '<div class="corpo">' +
      menuWeb("notifica") +
      '<div class="conteudo">' +
        '<div class="h4" style="font-size:17px">Enviar notificação</div>' +
        '<div class="sub">Aviso específico aos parceiros — chega como Alerta no aplicativo.</div>' +
        '<div class="card" style="margin-top:18px;margin-bottom:0;padding:20px 22px;max-width:560px">' +
          '<div class="rotulo" style="margin-top:0">Para quem</div>' +
          '<div style="margin-top:8px"><button class="chip" type="button" data-press aria-pressed="true">Todos os parceiros</button><button class="chip" type="button" data-press aria-pressed="false">Só ativos</button><button class="chip" type="button" data-press aria-pressed="false">Por região</button><button class="chip" type="button" data-press aria-pressed="false">Parceiro específico</button></div>' +
          '<div class="rotulo" style="margin-top:16px">Aviso</div>' +
          '<div class="campo-web" style="margin-top:8px"><span>Título · ex.: Novo benefício no catálogo</span></div>' +
          '<div class="campo-web" style="height:auto;min-height:64px;align-items:flex-start"><span style="padding-top:10px">Mensagem · ex.: A consulta jurídica agora também atende contratos de aluguel.</span></div>' +
          '<button class="botao tinta" type="button" style="width:auto;margin-top:14px;padding:0 22px" data-aviso="No painel final, envia o aviso direto para o aplicativo dos parceiros selecionados.">Enviar notificação</button>' +
        '</div>' +
        '<div class="rotulo" style="margin-top:20px">Enviadas recentemente</div>' +
        '<div class="card" style="margin-top:6px;margin-bottom:0;padding:4px 16px">' +
          '<div class="lista">' +
            '<div><div class="ico">✓</div><div class="txt"><b>Redução Alphaville −8%</b><small>38 parceiros · 27/11 · aberta por 31</small></div></div>' +
            '<div><div class="ico">✓</div><div class="txt"><b>Novo benefício no catálogo</b><small>38 parceiros · 20/11 · aberta por 26</small></div></div>' +
            '<div><div class="ico">✓</div><div class="txt"><b>Convite aprovado · Camila T.</b><small>1 parceiro · 14/11 · aberta</small></div></div>' +
          "</div>" +
        "</div>" +
      "</div>" +
    "</div>" },

  { id: "smtx", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Sincronização SMTX", rotuloLista: "29 · Sincronização SMTX", vip: null,
    html: '<div class="corpo">' +
      menuWeb("smtx") +
      '<div class="conteudo">' +
        '<div class="h4" style="font-size:17px">Sincronização SMTX</div>' +
        '<div class="sub">Os imóveis do site Casa Elo entram aqui direto do CRM SMTX.</div>' +
        '<div class="kpi-linha" style="margin:18px 0 20px">' +
          "<div><b>128</b><span>imóveis sincronizados</span></div>" +
          "<div><b>09:12</b><span>última atualização hoje</span></div>" +
          "<div><b>0</b><span>falhas</span></div>" +
          "<div><b>3</b><span>novos hoje</span></div>" +
        "</div>" +
        '<table>' +
          '<tr><th>Imóvel</th><th>Origem SMTX</th><th>Atualizado</th><th>Status</th></tr>' +
          '<tr><td><b style="font-weight:600">Casa em condomínio · Alphaville</b></td><td>SMTX #4012</td><td>hoje 09:12</td><td><span class="badge b-verde">Sincronizado</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Apto alto padrão · Beira-mar</b></td><td>SMTX #3987</td><td>hoje 09:12</td><td><span class="badge b-verde">Sincronizado</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Terreno · Zona Sul</b></td><td>SMTX #3901</td><td>ontem 18:40</td><td><span class="badge b-verde">Sincronizado</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Sala comercial · Centro</b></td><td>SMTX #4015</td><td>hoje 09:12</td><td><span class="badge b-ouro">Imagens em processamento</span></td></tr>' +
        "</table>" +
        '<div class="sub" style="margin-top:16px;display:flex;align-items:center;gap:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;color:var(--verde);flex:none"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg><span><b style="color:var(--tinta);font-weight:600">Cadastrou ou atualizou no SMTX, reflete na hora</b> na vitrine do site e no aplicativo dos parceiros.</span></div>' +
      "</div>" +
    "</div>" },

  { id: "equipe", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Equipe admin", rotuloLista: "30 · Equipe admin", vip: null,
    html: '<div class="corpo">' +
      menuWeb("equipe") +
      '<div class="conteudo">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><div><div class="h4" style="font-size:17px">Equipe admin</div><div class="sub">Usuários da liderança com acesso ao painel e dupla verificação por SMS.</div></div><button class="botao" type="button" style="width:auto;margin-top:0;padding:0 18px" data-aviso="No painel final, abre o formulário de cadastro do novo usuário admin.">+ Novo usuário admin</button></div>' +
        '<table style="margin-top:16px">' +
          '<tr><th>Usuário</th><th>Perfil</th><th>E-mail</th><th>Status</th></tr>' +
          '<tr><td><b style="font-weight:600">Marina Bassetto</b></td><td>Diretoria</td><td>marina@casaelo.com.br</td><td><span class="badge b-verde">Ativo</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Pedro Alves</b></td><td>Gerência</td><td>pedro@casaelo.com.br</td><td><span class="badge b-verde">Ativo</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Ana Duarte</b></td><td>Gerência</td><td>ana@casaelo.com.br</td><td><span class="badge b-verde">Ativo</span></td></tr>' +
        "</table>" +
        '<div class="sub" style="margin-top:16px;display:flex;align-items:center;gap:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;color:var(--ouro);flex:none"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg><span><b style="color:var(--tinta);font-weight:600">Quem cadastra:</b> só a diretoria cria e desativa contas de admin.</span></div>' +
      "</div>" +
    "</div>" },

  { id: "motivos", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Motivos de desativação", rotuloLista: "31 · Motivos de desativação", vip: null,
    html: '<div class="corpo">' +
      menuWeb("motivos") +
      '<div class="conteudo">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><div><div class="h4" style="font-size:17px">Motivos de desativação</div><div class="sub">Motivos que o parceiro vê quando diz que o imóvel saiu da carteira na revisão de 45 dias.</div></div><button class="botao" type="button" style="width:auto;margin-top:0;padding:0 18px" data-aviso="No painel final, abre o campo para cadastrar um novo motivo.">+ Novo motivo</button></div>' +
        '<div class="card" style="margin-top:18px;margin-bottom:0;padding:4px 16px;max-width:560px">' +
          '<div class="lista">' +
            '<div><div class="ico">✓</div><div class="txt"><b>Vendido</b><small>padrão do programa · 12 usos este mês</small></div><span class="badge b-verde">Ativo</span></div>' +
            '<div><div class="ico">✓</div><div class="txt"><b>Proprietário retirou da venda</b><small>7 usos este mês</small></div><span class="badge b-verde">Ativo</span></div>' +
            '<div><div class="ico">✓</div><div class="txt"><b>Alugado</b><small>2 usos este mês</small></div><span class="badge b-verde">Ativo</span></div>' +
            '<div><div class="ico">✓</div><div class="txt"><b>Outro motivo</b><small>abre campo livre para o parceiro escrever</small></div><span class="badge b-verde">Ativo</span></div>' +
          "</div>" +
        "</div>" +
      "</div>" +
    "</div>" },

  { id: "politicas", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Políticas de uso e privacidade", rotuloLista: "32 · Políticas de uso e privacidade", vip: null,
    html: '<div class="corpo">' +
      menuWeb("politicas") +
      '<div class="conteudo">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><div><div class="h4" style="font-size:17px">Políticas de uso e privacidade</div><div class="sub">O texto publicado aparece no aplicativo do parceiro (Perfil → Política de uso e privacidade).</div></div><button class="botao" type="button" style="width:auto;margin-top:0;padding:0 18px" data-aviso="No painel final, abre o editor para redigir a nova versão da política.">+ Nova versão</button></div>' +
        '<table style="margin-top:16px">' +
          '<tr><th>Versão</th><th>Vigente desde</th><th>Publicação</th><th>Status</th></tr>' +
          '<tr><td><b style="font-weight:600">v2 · programa Partners</b></td><td>01/12/2026</td><td>38 parceiros notificados</td><td><span class="badge b-verde">Vigente</span></td></tr>' +
          '<tr><td><b style="font-weight:600">v1 · lançamento</b></td><td>15/03/2026</td><td>—</td><td><span class="badge b-neutro">Arquivada</span></td></tr>' +
        "</table>" +
        '<div class="sub" style="margin-top:16px;display:flex;align-items:center;gap:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;color:var(--vermelho);flex:none"><path d="M7 3h10a1 1 0 0 1 1 1v17l-6-3-6 3V4a1 1 0 0 1 1-1z"/></svg><span><b style="color:var(--tinta);font-weight:600">Publicada</b>, a nova versão chega como alerta no app e o parceiro confirma a ciência.</span></div>' +
      "</div>" +
    "</div>" },

  { id: "config", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Configurações", rotuloLista: "33 · Configurações da plataforma", vip: null,
    html: '<div class="corpo">' +
      menuWeb("config") +
      '<div class="conteudo">' +
        '<div class="h4" style="font-size:17px">Configurações da plataforma</div>' +
        '<div class="sub">Ajustes gerais do programa — alterados só pela diretoria.</div>' +
        '<div style="display:flex;gap:26px;margin-top:20px;align-items:stretch">' +
          '<div style="flex:1;min-width:0">' +
            '<div style="font-size:13px;font-weight:600">Programa</div>' +
            '<div class="card" style="margin-top:10px;margin-bottom:0">' +
              '<div class="status-linha"><span>Nome do programa</span><b>CASA ELO Partners</b></div>' +
              '<div class="status-linha"><span>Domínio do painel</span><b>partners.casaelo.com.br</b></div>' +
              '<div class="status-linha" style="border-bottom:0"><span>Modo de entrada</span><b>convite privado (QR + código)</b></div>' +
            '</div>' +
            '<div style="font-size:13px;font-weight:600;margin-top:20px">Gamificação · pontos</div>' +
            '<div class="card" style="margin-top:10px;margin-bottom:0">' +
              '<div class="status-linha"><span>Venda aprovada</span><b>+60 pts</b></div>' +
              '<div class="status-linha"><span>Indicar um parceiro</span><b>+50 pts</b></div>' +
              '<div class="status-linha" style="border-bottom:0"><span>Indicar imóvel para aluguel</span><b>+40 pts</b></div>' +
            '</div>' +
          '</div>' +
          '<div style="flex:1;min-width:0">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:13px;font-weight:600;margin-top:20px"><span>Categorias dos corretores</span><button class="botao ghost" type="button" style="width:auto;margin-top:0;padding:0 14px;font-size:11.5px" data-aviso="No painel final, abre o formulário para criar uma nova categoria: nome, critério de entrada e selo.">+ Nova categoria</button></div>' +
            '<div class="card" style="margin-top:10px;margin-bottom:0">' +
              '<div class="status-linha"><span><span class="badge b-bronze">Bronze</span></span><b>até 2 vendas no semestre</b></div>' +
              '<div class="status-linha"><span><span class="badge b-prata">Prata</span></span><b>3 vendas ou R$ 2 mi no semestre</b></div>' +
              '<div class="status-linha"><span><span class="badge b-ouro">Ouro</span></span><b>5 vendas ou R$ 4 mi no semestre</b></div>' +
              '<div class="status-linha" style="border-bottom:0"><span><span class="badge b-verde">Platina</span></span><b>10 vendas ou R$ 8 mi no semestre</b></div>' +
            '</div>' +
            '<div class="sub" style="margin-top:8px">A categoria aparece na lista de corretores e no perfil do corretor, e sobe automaticamente conforme as vendas.</div>' +
            '<div style="font-size:13px;font-weight:600;margin-top:20px">Segurança</div>' +
            '<div class="card" style="margin-top:10px;margin-bottom:0">' +
              '<div class="status-linha"><span>Dupla verificação</span><b>ativa</b></div>' +
              '<div class="status-linha"><span>Revisão automática de imóveis</span><b>cada 45 dias</b></div>' +
              '<div class="status-linha" style="border-bottom:0"><span>Políticas vigentes</span><b>v2 · 01/12/2026</b></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      "</div>" +
    "</div>" },
];

(function () {
  var lista = window.CasaEloTELAS || [];
  window.CasaEloTELAS = lista.concat(window.CasaEloTELAS_WEB);
})();
})();
