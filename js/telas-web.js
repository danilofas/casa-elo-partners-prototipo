(function () {
  var I = window.CasaElo.icones;
  var LOGO = '<div style="font-weight:700;letter-spacing:2px;font-size:14px;color:#fff">CASA ELO <span style="opacity:.85;font-weight:500">PARTNERS</span></div>';

  function menuWeb(atual) {
    var itens = [
      { id: "visao", rotulo: "Visão geral" },
      { id: "parceiros", rotulo: "Corretores parceiros" },
      { id: "leads", rotulo: "Leads VIP" },
      { aviso: "No aplicativo final, este módulo mostra os imóveis e exclusividades da vitrine sincronizada.", rotulo: "Imóveis & exclusividades" },
      { id: "comissoes", rotulo: "Comissões e repasses" },
      { id: "sejaap", rotulo: "SejaAP · créditos" }
    ];
    return '<div class="menu" role="navigation" aria-label="Menu do painel">' +
      '<div style="font-weight:700;letter-spacing:1.5px;font-size:11.5px;color:var(--vermelho);padding:0 12px 10px">CASA ELO <span style="color:var(--tinta)">PARTNERS</span></div>' +
      itens.map(function (it) {
        return '<div' + (it.id ? ' role="button" tabindex="0" data-go="' + it.id + '"' : ' data-aviso="' + it.aviso + '"') + (it.id === atual ? ' class="on"' : "") + ">" + it.rotulo + "</div>";
      }).join("") +
      '<div style="margin-top:18px;padding:0 12px;font-size:10.5px;color:var(--tinta-suave);line-height:1.6">Acesso restrito à gerência e à diretoria.</div>' +
      "</div>";
  }

window.CasaEloTELAS_WEB = [

  { id: "web-login", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Entrada do painel", rotuloLista: "13 · Entrada do painel (login web)", vip: null,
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
    title: "Visão geral", rotuloLista: "14 · Visão geral", vip: null,
    html: '<div class="corpo">' +
      menuWeb("visao") +
      '<div class="conteudo">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><div class="h4" style="font-size:17px">Visão geral · novembro</div><span class="nota-fina">Dados de demonstração · 27 nov, 14:02</span></div>' +
        '<div class="kpi-linha" style="margin:18px 0 24px">' +
          '<div><b class="conta" data-para="38">38</b><span>parceiros ativos</span></div>' +
          '<div><b class="conta" data-para="24">24</b><span>leads VIP hoje</span></div>' +
          '<div><b>R$ 214 mil</b><span>a repassar</span></div>' +
        "</div>" +
        '<div style="display:flex;gap:32px;align-items:stretch">' +
          '<div style="flex:1.6;min-width:0">' +
            '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px"><div style="font-size:13px;font-weight:600">Vendas por mês</div><div style="text-align:right;white-space:nowrap"><span style="font-size:22px;font-weight:700;color:var(--vermelho);font-variant-numeric:tabular-nums">R$ 4,2 mi</span><span class="nota-fina" style="display:block">em novembro</span></div></div>' +
            '<svg class="linha-graf" viewBox="0 0 100 34" preserveAspectRatio="none" style="height:250px;margin-top:12px" aria-hidden="true">' +
              '<line x1="0" y1="7" x2="100" y2="7" stroke="#ECE6E1" stroke-width="0.2"/>' +
              '<line x1="0" y1="16" x2="100" y2="16" stroke="#ECE6E1" stroke-width="0.2"/>' +
              '<line x1="0" y1="25" x2="100" y2="25" stroke="#ECE6E1" stroke-width="0.2"/>' +
              '<path class="linha" d="M2 28 20 24 40 26 58 16 78 18 98 6" pathLength="100"/>' +
              '<circle cx="98" cy="6" r="1.8" fill="#C8102E" stroke="#fff" stroke-width="0.6"/>' +
            '</svg>' +
            '<div class="linha-mini" style="justify-content:space-between;margin-top:6px"><span>jun</span><span>jul</span><span>ago</span><span>set</span><span>out</span><span>nov</span></div>' +
          "</div>" +
          '<div style="flex:1;min-width:0;display:flex;flex-direction:column">' +
            '<div style="font-size:13px;font-weight:600">Vendas por região</div>' +
            '<div class="rank">' +
              '<div class="destaque"><span class="nome">Litoral</span><span class="trilho"><i style="--w:88%"></i></span><span class="val">R$ 1,4 mi</span></div>' +
              '<div><span class="nome">Sul</span><span class="trilho"><i style="--w:74%"></i></span><span class="val">R$ 1,2 mi</span></div>' +
              '<div><span class="nome">Norte</span><span class="trilho"><i style="--w:64%"></i></span><span class="val">R$ 0,9 mi</span></div>' +
              '<div><span class="nome">Centro</span><span class="trilho"><i style="--w:52%"></i></span><span class="val">R$ 0,7 mi</span></div>' +
            "</div>" +
            '<div style="margin-top:auto;padding-top:20px">' +
              '<div class="status-linha"><span>Repasses em dia</span><b>97%</b></div>' +
              '<div class="status-linha"><span>Próximo lote</span><b>05/12</b></div>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<button type="button" style="background:none;border:0;padding:0;margin-top:24px;font-family:inherit;font-size:12.5px;font-weight:600;color:var(--vermelho)" data-go="leads">Ver os leads VIP de hoje →</button>' +
      "</div>" +
    "</div>" },

  { id: "parceiros", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Corretores parceiros", rotuloLista: "15 · Corretores parceiros", vip: null,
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
    title: "Leads VIP", rotuloLista: "16 · Leads VIP", vip: null,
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

  { id: "comissoes", kind: "desk", tab: null,
    origem: "Painel web", group: "🖥️ Painel da liderança (web)",
    title: "Comissões e repasses", rotuloLista: "17 · Comissões e repasses", vip: null,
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
    title: "SejaAP · créditos", rotuloLista: "18 · SejaAP · créditos", vip: null,
    html: '<div class="corpo">' +
      menuWeb("sejaap") +
      '<div class="conteudo">' +
        '<div class="h4" style="font-size:17px">SejaAP · capacitação como recompensa</div>' +
        '<div class="sub">Cada venda destrava créditos que viram cursos e vouchers.</div>' +
        '<div class="kpi-linha" style="margin:18px 0 20px">' +
          "<div><b class=\"conta\" data-para=\"2640\">2.640</b><span>créditos distribuídos</span></div>" +
          "<div><b class=\"conta\" data-para=\"142\">142</b><span>aulas concluídas</span></div>" +
          "<div><b class=\"conta\" data-para=\"31\">31</b><span>vouchers liberados</span></div>" +
        "</div>" +
        '<table>' +
          '<tr><th>Trilha</th><th>Créditos</th><th>Conclusão</th></tr>' +
          '<tr><td><b style="font-weight:600">Negociação Avançada</b></td><td>150</td><td><span class="mini-barra" style="--w:72"><i></i></span>72%</td></tr>' +
          '<tr><td><b style="font-weight:600">Tráfego Imobiliário</b></td><td>120</td><td><span class="mini-barra" style="--w:58"><i></i></span>58%</td></tr>' +
          '<tr><td><b style="font-weight:600">Contratos seguros</b></td><td>100</td><td><span class="mini-barra" style="--w:34"><i></i></span>34%</td></tr>' +
        "</table>" +
        '<div class="sub" style="margin-top:16px;display:flex;align-items:center;gap:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;color:var(--vermelho);flex:none"><path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.8v4.4c0 1.3 2.6 2.6 5.5 2.6s5.5-1.3 5.5-2.6v-4.4"/></svg><span><b style="color:var(--tinta);font-weight:600">Destaque do mês:</b> 12 parceiros concluíram a trilha de Negociação Avançada com as vendas de novembro.</span></div>' +
      "</div>" +
    "</div>" }
];

(function () {
  var lista = window.CasaEloTELAS || [];
  window.CasaEloTELAS = lista.concat(window.CasaEloTELAS_WEB);
})();
})();
