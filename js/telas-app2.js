(function () {
  var I = window.CasaElo.icones;
  var APPBAR = '<div class="appbar"><div class="logo-app">CASA ELO <span>PARTNERS</span></div></div>';
  var BUSCA = function (txt) {
    return '<div class="campo" style="margin-top:12px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/></svg>Buscar ' + txt + '</div>';
  };

window.CasaEloTELAS_APP2 = [

  { id: "financiamento", kind: "phone", tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Financiamento · correspondente", rotuloLista: "8 · Financiamento (correspondente bancário)",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
      '<div class="h4" style="margin-top:4px">Financiamento do imóvel</div>' +
      '<div class="sub">Preencha os dados do cliente — o correspondente bancário parceiro da Casa Elo faz a análise de crédito e entra em contato direto com ele.</div>' +
      '<div class="card" style="margin-top:14px;margin-bottom:0">' +
        '<div class="campo" style="margin-top:0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/></svg><b>Nome do cliente · ex.: Ana e Paulo Souza</b></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg><b>Telefone do cliente · (51) 9 8123-4567</b></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/></svg><b>Imóvel de interesse · Casa em condomínio · Alphaville</b></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 7.5c0-1.7 2.2-3 5-3s5 1.3 5 3-2.2 3-5 3-5 1.3-5 3 2.2 3 5 3 5-1.3 5-3"/></svg><b>Valor do imóvel · R$ 1.850.000</b></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg><b>Entrada estimada · R$ 370 mil (20%)</b></div>' +
        '<div class="rotulo" style="margin-top:14px">Melhor período para contato</div>' +
        '<div style="margin-top:6px"><button class="chip" type="button" data-press aria-pressed="true">Manhã</button><button class="chip" type="button" data-press aria-pressed="false">Tarde</button><button class="chip" type="button" data-press aria-pressed="false">Noite</button></div>' +
        '<div class="sub" style="font-size:10.5px;margin-top:8px">O correspondente parceiro fala com o seu cliente — os dados dele não são expostos a ninguém da concorrência.</div>' +
      '</div>' +
      '<button class="botao" type="button" data-salvar="Enviando ao correspondente…" data-go="detalhe" style="margin-top:14px">Enviar ao correspondente parceiro</button>' +
      '<div class="sub" style="text-align:center;margin-top:8px">A parceria com o correspondente bancário está sendo fechada — cada envio fica registrado com a gerência.</div>' +
    "</div>" },

  { id: "imoveis", kind: "phone", tab: "carteira",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Meus imóveis", rotuloLista: "9 · Meus imóveis (carteira)",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
      '<div class="abas"><button type="button" aria-pressed="true">Meus imóveis</button><button type="button" data-go="financeiro" aria-pressed="false">Financeiro</button></div>' +
      '<div class="h4" style="margin-top:12px">Meus imóveis</div>' +
      '<div class="sub">Somente o seu portfólio — o financeiro fica na aba ao lado.</div>' +
      BUSCA("por endereço ou status do imóvel") +
      '<div class="rotulo" style="margin-top:14px">Portfólio</div>' +
      '<div class="cartoes" style="margin-bottom:2px">' +
        '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/></svg></span><span class="badge b-verde">à venda</span></div><b>Casa 3 dormitórios · Passo da Areia</b><small>R$ 620.000 · na vitrine desde 18 nov</small></div>' +
        '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/></svg></span><span class="badge b-neutro">em aprovação</span></div><b>Apartamento 2 dormitórios · Menino Deus</b><small>R$ 450.000 · enviado à gerência em 27 nov</small></div>' +
        '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/></svg></span><span class="badge b-ouro">vendido</span></div><b>Casa · Jardim Europa</b><small>R$ 1.120.000 · venda aprovada em 27 nov</small></div>' +
      "</div>" +
      '<button class="botao" type="button" data-go="novo-imovel" style="margin-top:10px">Incluir imóvel da minha carteira</button>' +
      '<div class="sub" style="text-align:center;margin-top:8px">A gerência avalia e libera o imóvel na vitrine do programa.</div>' +
    "</div>" },

  { id: "financeiro", kind: "phone", tab: "carteira",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Financeiro", rotuloLista: "10 · Financeiro (comissões)",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
      '<div class="abas"><button type="button" data-go="imoveis" aria-pressed="false">Meus imóveis</button><button type="button" aria-pressed="true">Financeiro</button></div>' +
      '<div class="h4" style="margin-top:12px">Financeiro</div>' +
      '<div class="sub">Total de comissões geradas e o extrato de cada uma.</div>' +
      '<div class="card destaque" style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:12px">' +
        '<div><div class="sub">Comissões geradas</div><div class="preco conta" data-para="12350" data-prefixo="R$ " style="font-size:24px">R$ 12.350</div></div>' +
        '<span class="badge b-verm" style="text-align:right">2 vendas<br>aprovadas</span>' +
      "</div>" +
      BUSCA("por imóvel, data ou valor") +
      '<div class="rotulo">Extrato de comissões</div>' +
      '<div class="cartoes" style="margin-bottom:0">' +
        '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10a1 1 0 0 1 1 1v17l-6-3-6 3V4a1 1 0 0 1 1-1z"/></svg></span><span class="valor pos">+ R$ 4.200</span></div><b>Comissão · venda Jardim Europa</b><small>27 nov · liberada para pagamento</small></div>' +
        '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10a1 1 0 0 1 1 1v17l-6-3-6 3V4a1 1 0 0 1 1-1z"/></svg></span><span class="valor pos">+ R$ 8.150</span></div><b>Comissão · venda Centro</b><small>02 nov · paga em conta</small></div>' +
        '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 7.5c0-1.7 2.2-3 5-3s5 1.3 5 3-2.2 3-5 3-5 1.3-5 3 2.2 3 5 3 5-1.3 5-3"/></svg></span><span class="valor neg">− R$ 1.000</span></div><b>Adiantamento de comissão</b><small>12 nov · desconta na próxima comissão</small></div>' +
      "</div>" +
      '<button class="botao ghost" type="button" data-aviso="No aplicativo, abre o extrato completo com todas as comissões e adiantamentos.">Ver extrato completo</button>' +
    "</div>" },

  { id: "novo-imovel", kind: "phone", tab: "carteira",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Incluir imóvel da carteira", rotuloLista: "11 · Incluir imóvel da carteira",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
      '<div class="h4" style="margin-top:4px">Incluir imóvel da carteira</div>' +
      '<div class="sub">Um imóvel seu para a gerência avaliar e liberar na vitrine.</div>' +
      '<div class="card" style="margin-top:14px;margin-bottom:0">' +
        '<div class="campo" style="margin-top:0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.2-6.5-10.2a6.5 6.5 0 0 1 13 0C18.5 15.8 12 21 12 21z"/><circle cx="12" cy="10.6" r="2.3"/></svg><b>Endereço do imóvel</b></div>' +
        '<div style="margin-top:10px"><button class="chip" type="button" data-press aria-pressed="true">Casa</button><button class="chip" type="button" data-press aria-pressed="false">Apartamento</button><button class="chip" type="button" data-press aria-pressed="false">Terreno</button><button class="chip" type="button" data-press aria-pressed="false">Comercial</button></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 7.5c0-1.7 2.2-3 5-3s5 1.3 5 3-2.2 3-5 3-5 1.3-5 3 2.2 3 5 3 5-1.3 5-3"/></svg><b>Valor pedido · R$ 620.000</b></div>' +
        '<div class="rotulo" style="margin-top:14px">Fotos do imóvel</div>' +
        '<div class="tira-fotos" style="margin:0"><div></div><div></div><div></div><div></div></div>' +
        '<div class="sub" style="font-size:10.5px;margin-top:6px">Até 6 fotos. A gerência organiza o material antes de subir para a vitrine.</div>' +
        '<div class="rotulo" style="margin-top:14px">Quem pode ver este imóvel</div>' +
        '<div style="margin-top:6px"><button class="chip" type="button" data-press aria-pressed="true">Oculto · só eu vejo</button><button class="chip" type="button" data-press aria-pressed="false">Visível a outros parceiros</button></div>' +
        '<div class="sub" style="font-size:10.5px;margin-top:6px">Visível? O imóvel aparece na vitrine com a etiqueta <b>imóvel de parceiro</b>, e você decide isso a qualquer momento.</div>' +
      '</div>' +
      '<button class="botao" type="button" data-salvar="Enviando à gerência…" data-go="imoveis" style="margin-top:14px">Enviar para aprovação</button>' +
      '<div class="sub" style="text-align:center;margin-top:8px">Aprovado? O imóvel fica disponível para venda na vitrine do programa.</div>' +
    "</div>" },

  { id: "capacitacao", kind: "phone", tab: "capacitacao",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Benefícios", rotuloLista: "12 · Benefícios (pontos e resgates)",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
      '<div class="h4" style="margin-top:4px">Benefícios</div>' +
      '<div class="sub">Seus pontos viram resgates com os parceiros do programa.</div>' +
      '<div class="card destaque" style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:12px">' +
        '<div><div class="sub">Saldo de pontos</div><div class="preco conta" data-para="240" style="font-size:24px">240</div></div>' +
        '<span class="badge b-verm" style="text-align:right">+60 pontos<br>por venda aprovada</span>' +
      "</div>" +
      BUSCA("benefício ou resgate") +
      '<div class="rotulo">Disponíveis para resgate</div>' +
      '<button class="card click" type="button" data-aviso="No aplicativo, confirma o resgate com os pontos e o voucher chega no seu e-mail." style="display:block;width:100%;text-align:left;padding:0;overflow:hidden">' +
        '<div class="foto" style="border-radius:17px 17px 0 0">Curso · Parceiro Academy</div>' +
        '<div style="padding:12px 14px 14px">' +
          '<span class="badge b-ouro">120 pontos</span>' +
          '<div class="h4" style="margin-top:6px;font-size:13.5px">Curso Tráfego Imobiliário</div>' +
          '<small style="display:block;font-size:11px;color:var(--tinta-suave);margin-top:2px;line-height:1.45">Curso premium do catálogo de parceiros.</small>' +
        "</div>" +
      "</button>" +
      '<button class="card click" type="button" data-aviso="No aplicativo, confirma o resgate com os pontos e a consulta é agendada com a retaguarda." style="display:block;width:100%;text-align:left;padding:0;overflow:hidden">' +
        '<div class="foto c2" style="border-radius:17px 17px 0 0">Consulta · Retaguarda jurídica</div>' +
        '<div style="padding:12px 14px 14px">' +
          '<span class="badge b-ouro">80 pontos</span>' +
          '<div class="h4" style="margin-top:6px;font-size:13.5px">Consulta jurídica de contratos</div>' +
          '<small style="display:block;font-size:11px;color:var(--tinta-suave);margin-top:2px;line-height:1.45">Retaguarda jurídica para a sua negociação.</small>' +
        "</div>" +
      "</button>" +
      '<button class="card click" type="button" data-aviso="No aplicativo, confirma o resgate com os pontos e o voucher chega no seu e-mail." style="display:block;width:100%;text-align:left;padding:0;overflow:hidden">' +
        '<div class="foto" style="border-radius:17px 17px 0 0;background:linear-gradient(135deg,#CDB4A0,#8C6A55)">Curso · Capacitação parceiros</div>' +
        '<div style="padding:12px 14px 14px">' +
          '<span class="badge b-ouro">150 pontos</span>' +
          '<div class="h4" style="margin-top:6px;font-size:13.5px">Curso Negociação Avançada</div>' +
          '<small style="display:block;font-size:11px;color:var(--tinta-suave);margin-top:2px;line-height:1.45">Do catálogo de capacitação dos parceiros.</small>' +
        "</div>" +
      "</button>" +
      '<div class="rotulo">Seus resgates</div>' +
      '<div class="cartoes" style="margin-bottom:0">' +
        '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8.5" width="16" height="4" rx="1"/><path d="M6.5 12.5V20h11v-7.5"/><path d="M12 8.5V20"/><path d="M12 8.5c-1.8 0-4.5-.8-4.5-2.7C7.5 4.6 8.7 4 9.7 4c1.6 0 2.3 2.6 2.3 4.5z"/><path d="M12 8.5c1.8 0 4.5-.8 4.5-2.7C16.5 4.6 15.3 4 14.3 4c-1.6 0-2.3 2.6-2.3 4.5z"/></svg></span><span class="valor neg">− 120 pts</span></div><b>Curso Tráfego Imobiliário</b><small>18 nov · voucher no seu e-mail</small></div>' +
        '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8.5" width="16" height="4" rx="1"/><path d="M6.5 12.5V20h11v-7.5"/><path d="M12 8.5V20"/><path d="M12 8.5c-1.8 0-4.5-.8-4.5-2.7C7.5 4.6 8.7 4 9.7 4c1.6 0 2.3 2.6 2.3 4.5z"/><path d="M12 8.5c1.8 0 4.5-.8 4.5-2.7C16.5 4.6 15.3 4 14.3 4c-1.6 0-2.3 2.6-2.3 4.5z"/></svg></span><span class="valor neg">− 80 pts</span></div><b>Consulta jurídica de contratos</b><small>02 nov · agendada com a retaguarda</small></div>' +
      "</div>" +
    "</div>" },

  { id: "alertas", kind: "phone", tab: "alertas",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Alertas em tempo real", rotuloLista: "13 · Alertas em tempo real",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
      '<div class="h4" style="margin-top:4px">Alertas</div>' +
      '<div class="sub">Avisos direcionados do time Casa Elo: preço, lançamentos, comissão e benefícios.</div>' +
      BUSCA("entre os seus alertas") +
      '<div class="cartoes" style="margin-top:12px;margin-bottom:0">' +
          '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 14 4-4 4 4 6-7 4 3"/><path d="M3 21h18"/></svg></span><span class="badge b-verde">−8%</span></div><b>Redução de preço</b><small>Casa em condomínio · Alphaville caiu para R$ 1,85 mi.</small></div>' +
          '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/></svg></span><span class="badge b-verm">novo</span></div><b>Novo lançamento exclusivo</b><small>Apto beira-mar só para parceiros até sexta.</small></div>' +
          '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 7.5c0-1.7 2.2-3 5-3s5 1.3 5 3-2.2 3-5 3-5 1.3-5 3 2.2 3 5 3 5-1.3 5-3"/></svg></span><span class="valor pos">R$ 4.200</span></div><b>Comissão liberada</b><small>Repasse da venda do Jardim Europa.</small></div>' +
          '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.8v4.4c0 1.3 2.6 2.6 5.5 2.6s5.5-1.3 5.5-2.6v-4.4"/></svg></span><span class="badge b-verde">+60</span></div><b>Pontos de benefícios</b><small>Você ganhou +60 pontos para trocar por benefícios.</small></div>' +
          '<button class="card click" type="button" data-go="oportunidade" style="display:block;width:100%;text-align:left;padding:12px 14px 13px"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3 5 13.5h5.5L11 21l8-10.5h-5.5z"/></svg></span><span class="badge b-verm">resposta</span></div><b>Oportunidade analisada</b><small>A gerência respondeu sua busca: 2 imóveis dos exclusivos combinam.</small></button>' +
          '<button class="card click" type="button" data-go="revisao" style="display:block;width:100%;text-align:left;padding:12px 14px 13px;margin-bottom:0"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8m-4-4v4m-6-17h12v5a6 6 0 0 1-12 0z"/><path d="M6 6H3.5a1 1 0 0 0-1 1.2c.3 1.6 1.4 3.3 3.6 3.8M18 6h2.5a1 1 0 0 1 1 1.2c-.3 1.6-1.4 3.3-3.6 3.8"/></svg></span><span class="badge b-ouro">45 dias</span></div><b>Revisão dos seus imóveis</b><small>A Casa Passo da Areia vence revisão — confirme se ainda está disponível.</small></button>' +
      "</div>" +
    "</div>" },

  { id: "perfil", kind: "phone", tab: "perfil",
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Perfil do parceiro", rotuloLista: "14 · Perfil do parceiro",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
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
      BUSCA("entre as suas conquistas") +
      '<div class="rotulo" style="margin-top:10px">Conquistas</div>' +
      '<div class="cartoes" style="margin-bottom:0">' +
        '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8m-4-4v4m-6-17h12v5a6 6 0 0 1-12 0z"/><path d="M6 6H3.5a1 1 0 0 0-1 1.2c.3 1.6 1.4 3.3 3.6 3.8M18 6h2.5a1 1 0 0 1 1 1.2c-.3 1.6-1.4 3.3-3.6 3.8"/></svg></span></div><b>Primeira venda</b><small>feita em abril</small></div>' +
        '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-2 7.5 5.5-3 5.5 3-2-7.5"/></svg></span></div><b>5 vendas em 2026</b><small>meta anual batida em novembro</small></div>' +
        '<div class="item"><div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg></span></div><b>Top 10 da região</b><small>em andamento</small></div>' +
      "</div>" +
      '<div class="card" style="margin-top:14px;margin-bottom:0">' +
        '<div class="rotulo" style="margin-top:0">Meus dados</div>' +
        '<div class="campo" style="margin-top:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg><b>marcos@corretor.com.br</b></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg><b>(51) 98123-4567</b></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.6" cy="7.4" r="1" fill="currentColor" stroke="none"/></svg><b>@marcos.corretor</b></div>' +
        '<div class="sub" style="margin-top:6px">CRECI ativo · 240 pontos · foto atualizada 30 nov</div>' +
      '</div>' +
      '<button class="botao ghost" type="button" data-aviso="No aplicativo, abre a edição dos seus dados cadastrais, incluindo foto, telefone e Instagram.">Atualizar meus dados</button>' +
      '<button class="botao ghost" type="button" data-go="politica" style="margin-top:8px">Política de uso e privacidade</button>' +
    "</div>" },

  { id: "indica", kind: "phone", tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Indicar um parceiro", rotuloLista: "15 · Indicar um parceiro",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
      '<div class="h4" style="margin-top:4px">Indicar um parceiro</div>' +
      '<div class="sub">A indicação aprovada rende <b style="color:var(--vermelho);font-weight:600">+50 pontos</b> para você.</div>' +
      '<div class="card destaque" style="margin-top:14px;text-align:center">' +
        '<div class="sub">SEU CÓDIGO DE PARCEIRO</div>' +
        '<div style="font-size:21px;font-weight:700;letter-spacing:1px;margin-top:4px;color:var(--vermelho)" class="conta">MV-2481</div>' +
        '<button class="botao" type="button" data-aviso="No aplicativo, abre o compartilhamento do convite (WhatsApp, e-mail ou link).">Compartilhar convite</button>' +
      "</div>" +
      '<div class="rotulo">Como funciona</div>' +
      '<div class="card" style="margin-bottom:0">' +
        '<div class="passo"><b>1</b><div class="txt"><b>Compartilhe seu código</b><small>com o corretor que quer entrar no programa.</small></div></div>' +
        '<div class="passo"><b>2</b><div class="txt"><b>A gerência avalia o candidato</b><small>em até 48 horas.</small></div></div>' +
        '<div class="passo"><b>3</b><div class="txt"><b>Aprovado? Pontos caem na sua conta</b><small>e você acompanha tudo por aqui.</small></div></div>' +
      "</div>" +
      '<button class="card click card-cta" type="button" data-go="aluguel" style="display:block;width:100%;text-align:left;padding:14px 16px 15px;margin-top:14px">' +
        '<div class="item-topo"><span class="ico-topo neutro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/></svg></span><span style="color:rgba(255,255,255,.9);font-weight:700">→</span></div>' +
        '<b style="display:block;font-size:12.5px;font-weight:700">Tem um imóvel para alugar?</b>' +
        '<small style="display:block;font-size:11px;margin-top:2px;line-height:1.45">Indique na tela "Imóvel para aluguel" e ganhe <b style="font-weight:700">+40 pontos</b> quando a indicação fechar.</small>' +
      "</button>" +
      '<div class="sub" style="text-align:center;margin-top:12px">2 indicações em análise — Rafael S. e Camila T.</div>' +
      "</div>" },

      { id: "aluguel", kind: "phone", tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Indicar imóvel para aluguel", rotuloLista: "16 · Indicar imóvel para aluguel",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
      '<div class="h4" style="margin-top:4px">Imóvel para aluguel</div>' +
      '<div class="sub">Indique um imóvel que você conhece — a indicação fechando rende <b style="color:var(--vermelho);font-weight:600">+40 pontos</b>.</div>' +
      '<div class="card" style="margin-top:14px;margin-bottom:0">' +
        '<div class="campo" style="margin-top:0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.2-6.5-10.2a6.5 6.5 0 0 1 13 0C18.5 15.8 12 21 12 21z"/><circle cx="12" cy="10.6" r="2.3"/></svg><b>Endereço do imóvel</b></div>' +
        '<div style="margin-top:10px"><button class="chip" type="button" data-press aria-pressed="true">Residencial</button><button class="chip" type="button" data-press aria-pressed="false">Comercial</button></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/></svg><b>Proprietário · (51) 99xxx-xxxx</b></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-5 4z"/></svg><b>O que o proprietário pede · ex.: 2 dorm., R$ 2.800/mês</b></div>' +
        '<div class="rotulo" style="margin-top:14px">Anexos (opcional)</div>' +
        '<div class="tira-fotos" style="margin:0"><div></div><div></div><div></div></div>' +
        '<div class="sub" style="font-size:10.5px;margin-top:6px">Fotos ou contato do imóvel, se tiver.</div>' +
      '</div>' +
      '<button class="botao" type="button" data-salvar="Enviando indicação…" data-go="inicio" style="margin-top:14px">Enviar indicação</button>' +
      '<div class="sub" style="text-align:center;margin-top:8px">A Casa Elo cuida da captação e do contrato — e os pontos caem na sua conta.</div>' +
    "</div>" },

  { id: "oportunidade", kind: "phone", tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Abrir oportunidade de negócio", rotuloLista: "17 · Abrir oportunidade de negócio",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
      '<div class="h4" style="margin-top:4px">Abrir oportunidade</div>' +
      '<div class="sub">Tem um cliente que a base não atendeu? Descreva — a gerência analisa e responde nos Alertas.</div>' +
      '<div class="card" style="margin-top:14px;margin-bottom:0">' +
        '<div class="campo" style="margin-top:0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-5 4z"/></svg><b>O que o cliente procura · ex.: apto 3 dorm. Moinhos até R$ 1,5 mi</b></div>' +
        '<div style="display:flex;gap:10px"><div class="campo" style="flex:1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.2-6.5-10.2a6.5 6.5 0 0 1 13 0C18.5 15.8 12 21 12 21z"/><circle cx="12" cy="10.6" r="2.3"/></svg><b>Moinhos de Vento</b></div></div>' +
        '<div class="campo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 7.5c0-1.7 2.2-3 5-3s5 1.3 5 3-2.2 3-5 3-5 1.3-5 3 2.2 3 5 3 5-1.3 5-3"/></svg><b>Valor pretendido · até R$ 1.500.000</b></div>' +
        '<button class="botao ghost" type="button" style="margin-top:10px" data-aviso="No aplicativo, abre a escolha de arquivos: fotos do cliente, documentos ou print da conversa.">Anexar arquivos (opcional)</button>' +
        '<div class="sub" style="font-size:10.5px;margin-top:6px">A oportunidade vai com seus dados — o cliente nunca é exposto.</div>' +
      '</div>' +
      '<button class="botao" type="button" data-salvar="Enviando à gerência…" data-go="inicio" style="margin-top:14px">Enviar para análise</button>' +
      '<div class="sub" style="text-align:center;margin-top:8px">A gerência toma as ações fora da plataforma e devolve a resposta por aqui.</div>' +
    "</div>" },

  { id: "revisao", kind: "phone", tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Revisão de 45 dias", rotuloLista: "18 · Revisão de 45 dias",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
      '<div class="h4" style="margin-top:4px">Revisão de 45 dias</div>' +
      '<div class="sub">A cada 45 dias o app pergunta se seus imóveis ainda estão disponíveis — é automático.</div>' +
      BUSCA("por imóvel em revisão") +
      '<div class="card" style="margin-top:12px">' +
        '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><b style="font-size:13px">Casa 3 dormitórios · Passo da Areia</b><span class="badge b-ouro">vence 05/12</span></div>' +
        '<div class="sub" style="margin-top:4px">Ainda está disponível para venda?</div>' +
        '<button class="botao" type="button" data-salvar="Renovando por 45 dias…" data-go="imoveis" style="margin-top:10px">Sim, renovar 45 dias</button>' +
        '<button class="botao ghost" type="button" data-aviso="No aplicativo, abre a escolha do motivo e o imóvel sai da sua carteira com o registro da data." style="margin-top:8px">Não está mais</button>' +
      '</div>' +
      '<div class="card" style="margin-bottom:0">' +
        '<div class="rotulo" style="margin-top:0">Se não estiver, escolha o motivo</div>' +
        '<div style="margin-top:8px"><button class="chip" type="button" data-press aria-pressed="false">Vendido</button><button class="chip" type="button" data-press aria-pressed="false">Proprietário retirou da venda</button><button class="chip" type="button" data-press aria-pressed="false">Alugado</button><button class="chip" type="button" data-press aria-pressed="false">Outro motivo</button></div>' +
        '<div class="sub" style="font-size:10.5px;margin-top:8px">O motivo que você escolher desativa o imóvel — e pode virar um novo negócio para o programa.</div>' +
      '</div>' +
      '<div class="card" style="display:flex;justify-content:space-between;gap:10px;align-items:center">' +
        '<div style="min-width:0"><b style="font-size:12.5px">Apartamento · Menino Deus</b><small style="display:block;font-size:11px;color:var(--tinta-suave);margin-top:2px">revisão renovada em 28/11</small></div>' +
        '<span class="badge b-verde">em dia</span>' +
      '</div>' +
      '<div class="sub" style="text-align:center;margin-top:10px">Imóveis renovados seguem na vitrine sem interrupção.</div>' +
    "</div>" },

  { id: "politica", kind: "phone", tab: null,
    origem: "App do corretor", group: "📱 Aplicativo do corretor (mobile)",
    title: "Política de uso e privacidade", rotuloLista: "19 · Política de uso e privacidade",
    vip: "Gerência &amp; Diretoria<small>Canal VIP</small>",
    html: APPBAR +
    '<div class="px">' +
      '<div class="h4" style="margin-top:4px">Política de uso e privacidade</div>' +
      '<div class="sub">Como o programa Casa Elo Partners cuida dos seus dados e dos seus clientes.</div>' +
      '<div class="card" style="margin-top:14px;margin-bottom:0">' +
        '<div class="passo"><b>1</b><div class="txt"><b>Uso do programa</b><small>acesso por convite privado, pontos e benefícios conforme o regulamento vigente.</small></div></div>' +
        '<div class="passo"><b>2</b><div class="txt"><b>Privacidade dos dados</b><small>seus dados e os do seu cliente ficam só na plataforma — nunca são compartilhados com outros parceiros.</small></div></div>' +
        '<div class="passo"><b>3</b><div class="txt"><b>Imóveis e oportunidades</b><small>as oportunidades abertas são visíveis apenas à gerência e à diretoria.</small></div></div>' +
        '<div class="passo"><b>4</b><div class="txt"><b>Comissões e repasses</b><small>regras de repasse descritas no contrato do parceiro, refletidas no extrato do app.</small></div></div>' +
      '</div>' +
      '<button class="botao ghost" type="button" data-aviso="No aplicativo, baixa a política vigente em PDF para ler depois.">Baixar em PDF</button>' +
      '<div class="sub" style="text-align:center;margin-top:10px">Versão vigente desde 01/12/2026 · gerenciada no painel da liderança.</div>' +
    "</div>" }
];

(function () {
  var lista = window.CasaEloTELAS || [];
  window.CasaEloTELAS = lista.concat(window.CasaEloTELAS_APP2);
})();
})();
