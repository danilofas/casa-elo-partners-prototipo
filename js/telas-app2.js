(function () {
  var I = window.CasaElo.icones;
  var APPBAR = '<div class="appbar"><div class="logo-app">CASA ELO <span>PARTNERS</span></div></div>';

window.CasaEloTELAS_APP2 = [

  { id: "simulador", kind: "phone", tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Simulador de financiamento", rotuloLista: "7 · Simulador de financiamento",
    vip: "Gerência &amp; Diretoria<small>Canal VIP direto, sem intermediários</small>",
    html: APPBAR +
    '<div class="px" style="padding-bottom:14px">' +
      '<div class="h4" style="margin-top:4px">Simulador de financiamento</div>' +
      '<div class="sub">Mostre entrada e parcelas ao cliente na hora.</div>' +
      '<div class="card" style="margin-top:14px">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline"><span class="sub">Valor do imóvel</span><span class="preco">R$ 1.850.000</span></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:12px"><span class="sub">Entrada</span><b style="font-size:13px">20% — arraste para ajustar</b></div>' +
        '<div class="barra" style="--w:20;margin-top:6px;height:10px"><i style="position:relative"></i></div>' +
        '<div class="sub" style="font-size:10.5px;margin-top:4px">Prazo: 360 meses · taxa 10,5% a.a.</div>' +
      "</div>" +
      '<div class="kpi-linha" style="margin:4px 0 16px">' +
        '<div><b class="conta" data-para="370" data-prefixo="R$ " data-sufixo=" mil">R$ 370 mil</b><span>entrada 20%</span></div>' +
        '<div><b class="conta" data-para="8930" data-prefixo="R$ ">R$ 8.930</b><span>parcela mensal</span></div>' +
      "</div>" +
      '<div class="rotulo">Compare entradas</div>' +
      '<div class="card" style="margin-bottom:8px">' +
        '<div class="graf-v" style="height:70px">' +
          '<div class="col"><i style="--w:64%"></i><span>20%</span></div>' +
          '<div class="col"><i style="--w:52%"></i><span>30%</span></div>' +
          '<div class="col"><i style="--w:36%"></i><span>50%</span></div>' +
        "</div>" +
        '<div class="sub" style="font-size:10.5px;margin-top:8px">Barra menor é parcela menor — entrada maior antecipa o repasse da sua comissão.</div>' +
      "</div>" +
      '<button class="botao" type="button" data-aviso="No aplicativo, envia a simulação para a liderança no canal VIP e registra a negociação.">Levar a simulação para a liderança</button>' +
    "</div>" },

  { id: "carteira", kind: "phone", tab: "carteira",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Carteira e repasses", rotuloLista: "8 · Carteira e repasses",
    vip: "Gerência &amp; Diretoria<small>Canal VIP direto, sem intermediários</small>",
    html: APPBAR +
    '<div class="px" style="padding-bottom:14px">' +
      '<div class="h4" style="margin-top:4px">Carteira</div>' +
      '<div class="sub">Suas comissões e o calendário de repasses.</div>' +
      '<div class="card" style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:12px">' +
        '<div><div class="sub">Disponível para repasse</div><div class="preco conta" data-para="4200" data-prefixo="R$ " style="font-size:24px">R$ 4.200</div></div>' +
        '<span class="badge b-verm" style="text-align:right">próximo lote<br>05 · dez</span>' +
      "</div>" +
      '<div class="rotulo">Extrato</div>' +
      '<div class="card" style="margin-bottom:0">' +
        '<div class="lista">' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10a1 1 0 0 1 1 1v17l-6-3-6 3V4a1 1 0 0 1 1-1z"/></svg></div><div class="txt"><b>Comissão · venda Jardim Europa</b><small>27 nov · repasse em 05/12</small></div><span class="valor pos">+ R$ 4.200</span></div>' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.8v4.4c0 1.3 2.6 2.6 5.5 2.6s5.5-1.3 5.5-2.6v-4.4"/></svg></div><div class="txt"><b>Créditos SejaAP</b><small>21 nov · venda aprovada</small></div><span class="valor pos">+ 60 pts</span></div>' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 7.5c0-1.7 2.2-3 5-3s5 1.3 5 3-2.2 3-5 3-5 1.3-5 3 2.2 3 5 3 5-1.3 5-3"/></svg></div><div class="txt"><b>Adiantamento de comissão</b><small>12 nov · desconta no próximo lote</small></div><span class="valor neg">− R$ 1.000</span></div>' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/></svg></div><div class="txt"><b>Repasse recebido · outubro</b><small>02 nov · em conta</small></div><span class="valor pos">+ R$ 8.150</span></div>' +
        "</div>" +
      "</div>" +
      '<button class="botao ghost" type="button" data-aviso="No aplicativo, abre o mês a mês com todos os repasses já realizados.">Ver todos os repasses</button>' +
    "</div>" },

  { id: "capacitacao", kind: "phone", tab: "capacitacao",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Capacitação SejaAP", rotuloLista: "9 · Capacitação SejaAP",
    vip: "Gerência &amp; Diretoria<small>Canal VIP direto, sem intermediários</small>",
    html: APPBAR +
    '<div class="px" style="padding-bottom:14px">' +
      '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-top:4px">' +
        '<div><div class="h4">Capacitação SejaAP</div><div class="sub">Seus créditos viram cursos.</div></div>' +
        '<span class="badge b-verm" style="white-space:nowrap">240 créditos</span>' +
      "</div>" +
      '<div class="card" style="margin-top:14px">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline"><div style="font-size:12.5px;font-weight:600">Trilha: Negociação Avançada</div><b style="font-size:13px" class="conta" data-para="72">72%</b></div>' +
        '<div class="barra" style="--w:72"><i></i></div>' +
        '<div class="sub" style="margin-top:8px">6 aulas · destrava com 150 créditos · <b style="color:var(--tinta);font-weight:600">+60 créditos por venda</b></div>' +
        '<button class="botao" type="button" data-salvar="Abrindo aula…" data-aviso="No aplicativo, abre a próxima aula da trilha em vídeo.">Continuar trilha</button>' +
      "</div>" +
      '<div class="rotulo">Próximas trilhas</div>' +
      '<div class="card" style="margin-bottom:0">' +
        '<div class="lista">' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="5.5"/><path d="m8.5 13-2 8 5.5-3 5.5 3-2-8"/></svg></div><div class="txt"><b>Tráfego Imobiliário · voucher liberado</b><small>Curso premium · suas vendas do mês destravaram</small></div><span class="badge b-ouro">120 pts</span></div>' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h8l4 4v14H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg></div><div class="txt"><b>Contratos seguros</b><small>Retaguarda jurídica Casa Elo</small></div><span class="badge b-neutro">100 pts</span></div>' +
        "</div>" +
      "</div>" +
    "</div>" },

  { id: "alertas", kind: "phone", tab: "alertas",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Alertas em tempo real", rotuloLista: "10 · Alertas em tempo real",
    vip: "Gerência &amp; Diretoria<small>Canal VIP direto, sem intermediários</small>",
    html: APPBAR +
    '<div class="px" style="padding-bottom:14px">' +
      '<div class="h4" style="margin-top:4px">Alertas</div>' +
      '<div class="sub">Avisos direcionados do time Casa Elo: preço, lançamentos, comissão e SejaAP.</div>' +
      '<div class="card" style="margin-top:14px;margin-bottom:0">' +
        '<div class="lista">' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 14 4-4 4 4 6-7 4 3"/><path d="M3 21h18"/></svg></div><div class="txt"><b>Redução de preço</b><small>Casa em condomínio · Alphaville caiu para R$ 1,85 mi.</small></div><span class="badge b-verde">−8%</span></div>' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/></svg></div><div class="txt"><b>Novo lançamento exclusivo</b><small>Apto beira-mar só para parceiros até sexta.</small></div><span class="badge b-verm">novo</span></div>' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 7.5c0-1.7 2.2-3 5-3s5 1.3 5 3-2.2 3-5 3-5 1.3-5 3 2.2 3 5 3 5-1.3 5-3"/></svg></div><div class="txt"><b>Comissão liberada</b><small>Repasse da venda do Jardim Europa.</small></div><span class="valor pos">R$ 4.200</span></div>' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.8v4.4c0 1.3 2.6 2.6 5.5 2.6s5.5-1.3 5.5-2.6v-4.4"/></svg></div><div class="txt"><b>Créditos SejaAP</b><small>Você ganhou +60 créditos. Curso premium destravado.</small></div><span class="badge b-verde">+60</span></div>' +
        "</div>" +
      "</div>" +
    "</div>" },

  { id: "perfil", kind: "phone", tab: "perfil",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Perfil do parceiro", rotuloLista: "11 · Perfil do parceiro",
    vip: "Gerência &amp; Diretoria<small>Canal VIP direto, sem intermediários</small>",
    html: APPBAR +
    '<div class="px" style="padding-bottom:14px">' +
      '<div style="text-align:center;margin-top:8px">' +
        '<div class="avatar avatar-grande">MV</div>' +
        '<div class="h4" style="margin-top:8px;font-size:17px">Marcos Vieira</div>' +
        '<div class="sub">Parceiro desde março · Região Sul</div>' +
        '<div style="margin-top:6px"><span class="selo-nivel">NÍVEL OURO</span></div>' +
      "</div>" +
      '<div class="card" style="margin-top:16px">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline"><div style="font-size:12.5px;font-weight:600">Progresso para PLATINA</div><b style="font-size:13px" class="conta" data-para="74">74%</b></div>' +
        '<div class="barra" style="--w:74"><i></i></div>' +
        '<div class="sub" style="margin-top:8px">Faltam 2 vendas ou R$ 3.000 de comissão no semestre.</div>' +
      "</div>" +
      '<div class="rotulo">Conquistas</div>' +
      '<div class="card" style="margin-bottom:0">' +
        '<div class="lista">' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8m-4-4v4m-6-17h12v5a6 6 0 0 1-12 0z"/><path d="M6 6H3.5a1 1 0 0 0-1 1.2c.3 1.6 1.4 3.3 3.6 3.8M18 6h2.5a1 1 0 0 1 1 1.2c-.3 1.6-1.4 3.3-3.6 3.8"/></svg></div><div class="txt"><b>Primeira venda</b><small>feita em abril</small></div></div>' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-2 7.5 5.5-3 5.5 3-2-7.5"/></svg></div><div class="txt"><b>5 vendas em 2026</b><small>meta anual batida em novembro</small></div></div>' +
          '<div><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg></div><div class="txt"><b>Top 10 da região</b><small>em andamento</small></div></div>' +
        "</div>" +
      "</div>" +
      '<div class="sub" style="text-align:center;margin-top:12px">(51) 98123-4567 · CRECI ativo · 240 créditos</div>' +
      '<button class="botao ghost" type="button" data-aviso="No aplicativo, abre a edição dos seus dados cadastrais.">Atualizar meus dados</button>' +
    "</div>" },

  { id: "indica", kind: "phone", tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Indicar um parceiro", rotuloLista: "12 · Indicar um parceiro",
    vip: "Gerência &amp; Diretoria<small>Canal VIP direto, sem intermediários</small>",
    html: APPBAR +
    '<div class="px" style="padding-bottom:14px">' +
      '<div class="h4" style="margin-top:4px">Indicar um parceiro</div>' +
      '<div class="sub">A indicação aprovada rende <b style="color:var(--vermelho);font-weight:600">+50 créditos SejaAP</b> para você.</div>' +
      '<div class="card" style="margin-top:14px;text-align:center">' +
        '<div class="sub">SEU CÓDIGO DE PARCEIRO</div>' +
        '<div style="font-size:21px;font-weight:700;letter-spacing:1px;margin-top:4px" class="conta">MV-2481</div>' +
        '<button class="botao" type="button" data-aviso="No aplicativo, abre o compartilhamento do convite (WhatsApp, e-mail ou link).">Compartilhar convite</button>' +
      "</div>" +
      '<div class="rotulo">Como funciona</div>' +
      '<div class="card" style="margin-bottom:0">' +
        '<div class="passo"><b>1</b><div class="txt"><b>Compartilhe seu código</b><small>com o corretor que quer entrar no programa.</small></div></div>' +
        '<div class="passo"><b>2</b><div class="txt"><b>A gerência avalia o candidato</b><small>em até 48 horas.</small></div></div>' +
        '<div class="passo"><b>3</b><div class="txt"><b>Aprovado? Créditos caem na sua conta</b><small>e você acompanha tudo por aqui.</small></div></div>' +
      "</div>" +
      '<div class="sub" style="text-align:center;margin-top:12px">2 indicações em análise — Rafael S. e Camila T.</div>' +
    "</div>" }
];

(function () {
  var lista = window.CasaEloTELAS || [];
  window.CasaEloTELAS = lista.concat(window.CasaEloTELAS_APP2);
})();
})();
