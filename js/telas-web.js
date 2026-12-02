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
    title: "Entrada do painel", rotuloLista: "19 · Entrada do painel (login web)", vip: null,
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
    title: "Visão geral", rotuloLista: "20 · Visão geral", vip: null,
    html: '<div class="corpo">' +
      menuWeb("visao") +
      '<div class="conteudo">' +
        '<div class="h4" style="font-size:19px">Visão geral · novembro</div>' +
        '<div class="sub" style="margin-top:10px">38 parceiros ativos · 24 leads VIP hoje</div>' +
        '<div style="display:flex;gap:46px;align-items:stretch;margin-top:30px">' +
          '<div style="flex:1.6;min-width:0">' +
            '<div style="font-size:13px;font-weight:600">Vendas por mês</div>' +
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
            '<div style="font-size:13px;font-weight:600">Vendas por região</div>' +
            '<div class="rank" style="margin-top:20px">' +
              '<div class="destaque"><span class="nome">Litoral</span><span class="trilho"><i style="--w:88%"></i></span><span class="val">R$ 1,4 mi</span></div>' +
              '<div><span class="nome">Sul</span><span class="trilho"><i style="--w:74%"></i></span><span class="val">R$ 1,2 mi</span></div>' +
              '<div><span class="nome">Norte</span><span class="trilho"><i style="--w:64%"></i></span><span class="val">R$ 0,9 mi</span></div>' +
              '<div><span class="nome">Centro</span><span class="trilho"><i style="--w:52%"></i></span><span class="val">R$ 0,7 mi</span></div>' +
            "</div>" +
            '<div style="margin-top:auto;padding-top:22px;border-top:1px solid var(--linha);margin-right:4px">' +
              '<div class="status-linha"><span>Repasses em dia</span><b>97%</b></div>' +
              '<div class="status-linha"><span>Próximo lote</span><b>05/12</b></div>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="nota-fina" style="margin-top:auto;padding-top:22px">Dados de demonstração · 27 nov, 14:02</div>' +
      "</div>" +
    "</div>" },

  { id: "parceiros", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Corretores parceiros", rotuloLista: "21 · Corretores parceiros", vip: null,
    html: '<div class="corpo">' +
      menuWeb("parceiros") +
      '<div class="conteudo">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><div><div class="h4" style="font-size:17px">Corretores parceiros</div><div class="sub">38 ativos · 12 em capacitação · 4 em análise</div></div><button class="botao" type="button" style="width:auto;margin-top:0;padding:0 18px" data-aviso="No painel final, abre o formulário para convidar um novo parceiro.">+ Convidar parceiro</button></div>' +
        '<div class="filtro" style="margin-top:16px"><button class="chip" type="button" data-press aria-pressed="true">Todos</button><button class="chip" type="button" data-press aria-pressed="false">Ativos</button><button class="chip" type="button" data-press aria-pressed="false">Em capacitação</button><button class="chip" type="button" data-press aria-pressed="false">Em análise</button></div>' +
        '<table>' +
          '<tr><th>Parceiro</th><th>Região</th><th>Vendas no mês</th><th>Status</th></tr>' +
          '<tr><td><b style="font-weight:600">Marcos Vieira</b></td><td>Zona Sul</td><td>2 · R$ 2,8 mi</td><td><span class="badge b-verde">Ativo</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Juliana Prado</b></td><td>Litoral</td><td>1 · R$ 980 mil</td><td><span class="badge b-verde">Ativo</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Rafael Nunes</b></td><td>Centro</td><td>—</td><td><span class="badge b-ouro">Em capacitação</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Camila Torres</b></td><td>Norte</td><td>—</td><td><span class="badge b-neutro">Em análise</span></td></tr>' +
        "</table>" +
        '<div class="sub" style="margin-top:16px;display:flex;align-items:center;gap:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;color:var(--ouro);flex:none"><path d="M8 21h8m-4-4v4m-6-17h12v5a6 6 0 0 1-12 0z"/><path d="M6 6H3.5a1 1 0 0 0-1 1.2c.3 1.6 1.4 3.3 3.6 3.8M18 6h2.5a1 1 0 0 1 1 1.2c-.3 1.6-1.4 3.3-3.6 3.8"/></svg><span><b style="color:var(--tinta);font-weight:600">Ranking do mês:</b> Marcos Vieira lidera a Zona Sul com R$ 2,8 mi e 100% dos repasses em dia.</span></div>' +
      "</div>" +
    "</div>" },

  { id: "leads", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Leads VIP", rotuloLista: "22 · Leads VIP", vip: null,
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
    title: "Oportunidades dos parceiros", rotuloLista: "23 · Oportunidades dos parceiros", vip: null,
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
    title: "Comissões e repasses", rotuloLista: "24 · Comissões e repasses", vip: null,
    html: '<div class="corpo">' +
      menuWeb("comissoes") +
      '<div class="conteudo">' +
        '<div class="h4" style="font-size:17px">Comissões e repasses · novembro</div>' +
        '<div class="sub">Transparência total: o parceiro vê o mesmo extrato no aplicativo.</div>' +
        '<div class="kpi-linha" style="margin:18px 0 20px">' +
          "<div><b>R$ 214 mil</b><span>a repassar</span></div>" +
          "<div><b>R$ 180 mil</b><span>repassado no mês</span></div>" +
          "<div><b>05/12</b><span>próximo lote</span></div>" +
          "<div><b>97%</b><span>em dia</span></div>" +
        "</div>" +
        '<table>' +
          '<tr><th>Parceiro</th><th>Origem</th><th>Valor</th><th>Data</th><th>Status</th></tr>' +
          '<tr><td><b style="font-weight:600">Marcos Vieira</b></td><td>Venda Jardim Europa</td><td>R$ 4.200</td><td>05/12</td><td><span class="badge b-ouro">Agendado</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Juliana Prado</b></td><td>Venda Beira-mar</td><td>R$ 3.150</td><td>05/12</td><td><span class="badge b-ouro">Agendado</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Marcos Vieira</b></td><td>Venda Centro</td><td>R$ 8.150</td><td>02/11</td><td><span class="badge b-verde">Pago</span></td></tr>' +
        "</table>" +
      "</div>" +
    "</div>" },

  { id: "sejaap", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Benefícios · pontos", rotuloLista: "25 · Benefícios · pontos", vip: null,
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
        '<div class="rotulo">Catálogo de benefícios · disponíveis para resgate no app</div>' +
        '<table>' +
          '<tr><th>Benefício</th><th>Parceiro / tipo</th><th>Pontos</th><th>Status</th></tr>' +
          '<tr><td><b style="font-weight:600">Curso Tráfego Imobiliário</b></td><td>Curso · Parceiro Academy</td><td>120</td><td><span class="badge b-verde">Ativo</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Consulta jurídica de contratos</b></td><td>Consulta · Retaguarda jurídica</td><td>80</td><td><span class="badge b-verde">Ativo</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Curso Negociação Avançada</b></td><td>Curso · Capacitação parceiros</td><td>150</td><td><span class="badge b-verde">Ativo</span></td></tr>' +
        "</table>" +
        '<div class="sub" style="margin-top:16px;display:flex;align-items:center;gap:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;color:var(--vermelho);flex:none"><rect x="4" y="8.5" width="16" height="4" rx="1"/><path d="M6.5 12.5V20h11v-7.5"/><path d="M12 8.5V20"/><path d="M12 8.5c-1.8 0-4.5-.8-4.5-2.7C7.5 4.6 8.7 4 9.7 4c1.6 0 2.3 2.6 2.3 4.5z"/><path d="M12 8.5c1.8 0 4.5-.8 4.5-2.7C16.5 4.6 15.3 4 14.3 4c-1.6 0-2.3 2.6-2.3 4.5z"/></svg><span><b style="color:var(--tinta);font-weight:600">Catálogo flexível:</b> qualquer parceiro ou tipo de benefício pode ser cadastrado e aparece no app para resgate.</span></div>' +
        '<div class="rotulo" style="margin-top:20px">Resgates feitos pelos parceiros</div>' +
        '<table>' +
          '<tr><th>Corretor</th><th>Benefício</th><th>Pontos</th><th>Data</th><th>Status</th></tr>' +
          '<tr><td><b style="font-weight:600">Marcos Vieira</b></td><td>Curso Tráfego Imobiliário</td><td>− 120</td><td>18/11</td><td><span class="badge b-ouro">Voucher enviado</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Juliana Prado</b></td><td>Consulta jurídica de contratos</td><td>− 80</td><td>02/11</td><td><span class="badge b-verde">Agendado</span></td></tr>' +
          '<tr><td><b style="font-weight:600">Marcos Vieira</b></td><td>Curso Negociação Avançada</td><td>− 150</td><td>26/10</td><td><span class="badge b-verde">Concluído</span></td></tr>' +
        "</table>" +
      "</div>" +
    "</div>" },

  { id: "notifica", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Enviar notificação", rotuloLista: "26 · Enviar notificação", vip: null,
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
    title: "Sincronização SMTX", rotuloLista: "27 · Sincronização SMTX", vip: null,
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
    title: "Equipe admin", rotuloLista: "28 · Equipe admin", vip: null,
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
    title: "Motivos de desativação", rotuloLista: "29 · Motivos de desativação", vip: null,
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
    title: "Políticas de uso e privacidade", rotuloLista: "30 · Políticas de uso e privacidade", vip: null,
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
    title: "Configurações", rotuloLista: "31 · Configurações da plataforma", vip: null,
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
            '<div style="font-size:13px;font-weight:600">Repasses</div>' +
            '<div class="card" style="margin-top:10px;margin-bottom:0">' +
              '<div class="status-linha"><span>Lote</span><b>todo dia 05</b></div>' +
              '<div class="status-linha"><span>Periodicidade</span><b>mensal</b></div>' +
              '<div class="status-linha" style="border-bottom:0"><span>Extrato no app</span><b>igual ao painel</b></div>' +
            '</div>' +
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
