/* Recria · quiz dos checklists. Dados, regra de direcionamento e tela.
   Os leads vão para a planilha própria do quiz (apps-script-quiz.gs), uma aba por checklist. */
var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby9760ZXnIre0fVUjAOh5C8ghZDP2P2LnIASPx90gmYKzBxvuARFa3h17YXEPnbDxOuvg/exec';

var SITE = 'https://www.agenciarecria.com.br/';

var MOMENTOS = ['Estou começando agora', 'Já vendo, mas sem constância', 'Vendo bem e quero crescer', 'Estou travado e não sei por quê'];
var VERBAS = ['Agora não consigo investir', 'Até R$ 50', 'De R$ 50 a R$ 200', 'De R$ 200 a R$ 500 por mês',
  'De R$ 500 a R$ 1.000 por mês', 'De R$ 1.000 a R$ 2.000 por mês', 'Mais de R$ 2.000 por mês'];
var JEITOS = ['Quero que façam por mim', 'Quero fazer, com alguém me direcionando', 'Quero aprender e fazer com a minha equipe'];

/* n = número do checklist; t = título; dor e desejo = perguntas; ebook = e-book do tema; brinde = checklist gratuito indicado */
var TEMAS = {
  'instagram': { n: 1, t: 'Instagram para o seu negócio', ebook: 'calendario', brinde: 5, social: true,
    dor: ['O que mais pesa hoje?', ['Não sei o que postar', 'Não tenho tempo', 'Não sei se meu cliente está lá', 'Já tentei e parei']],
    desejo: ['O que você mais quer do Instagram?', ['Ser conhecido na minha cidade', 'Receber pedidos de orçamento', 'Passar mais confiança', 'Vender direto por lá']] },
  'instagram-vendas': { n: 2, t: 'Instagram que vende', ebook: 'narrativas', brinde: 12, social: true,
    dor: ['Onde a venda para?', ['Tenho poucos seguidores', 'Curtem, mas não chamam', 'Chamam, mas não compram', 'Não posto com frequência']],
    desejo: ['O que você mais quer agora?', ['Mais mensagens de clientes', 'Mais vendas pelo perfil', 'Anúncio que dê retorno', 'Cliente comprando de novo']] },
  'site': { n: 3, t: 'O site da sua empresa', ebook: 'local', brinde: 5, site: true,
    dor: ['Por que a empresa ainda não tem site?', ['Acho caro', 'Não sei por onde começar', 'Sempre deixo para depois', 'Achei que rede social bastava']],
    desejo: ['O que o site precisa fazer por você?', ['Passar confiança', 'Receber orçamentos', 'Aparecer no Google', 'Vender ou agendar']] },
  'site-vendas': { n: 4, t: 'Um site que traz venda', ebook: 'local', brinde: 5, site: true,
    dor: ['O que mais incomoda no seu site?', ['Está antigo', 'É lento ou ruim no celular', 'Ninguém chama por ele', 'Não consigo atualizar']],
    desejo: ['O que você quer que mude?', ['Visual atual', 'Mais contatos', 'Aviso automático para o comercial', 'Aparecer no Google']] },
  'google': { n: 5, t: 'Google Meu Negócio', ebook: 'local', brinde: 1,
    dor: ['Como está o seu perfil no Google?', ['Não tenho ou não sei', 'Está incompleto', 'Quase não tem avaliação', 'Está certo, mas ninguém chama']],
    desejo: ['O que você mais quer?', ['Mais gente visitando', 'Mais ligações e mensagens', 'Mais avaliações', 'Ficar na frente na minha região']] },
  'consultoria': { n: 6, t: 'Destravar as vendas', ebook: 'estrutura', brinde: 13,
    dor: ['Onde você acha que está o gargalo?', ['Chega pouca gente', 'Chega gente, mas não fecha', 'Vendo, mas sobra pouco', 'Não faço ideia']],
    desejo: ['O que seria um bom resultado em 6 meses?', ['Vender mais', 'Ter lucro de verdade', 'Organizar o negócio', 'Saber o que priorizar']] },
  'mentoria': { n: 7, t: 'Crescer com direcionamento', ebook: 'estrutura', brinde: 6,
    dor: ['O que mais segura a sua expansão?', ['Não sei o que fazer primeiro', 'Não mantenho a constância', 'Decido tudo sem ter com quem trocar', 'Falta um plano']],
    desejo: ['Para onde você quer ir?', ['Faturar mais', 'Lançar ou aumentar uma oferta', 'Ter um comercial organizado', 'Depender menos de mim']] },
  'aprender': { n: 8, t: 'Aprender para vender mais', ebook: 'calendario', brinde: 13,
    dor: ['O que mais atrapalha?', ['Não sei por onde começar', 'Conteúdo demais e pouco resultado', 'Pouco tempo', 'Equipe sem orientação']],
    desejo: ['O que você quer aprender primeiro?', ['Conteúdo que vende', 'Anúncios', 'Organizar produtos e preços', 'Atendimento e vendas']] },
  'anuncios': { n: 9, t: 'Anúncios que trazem cliente', ebook: 'ads', brinde: 2,
    dor: ['Qual é a sua experiência com anúncio?', ['Nunca anunciei', 'Só usei o botão impulsionar', 'Anunciei e não vi retorno', 'Anuncio e quero melhorar']],
    desejo: ['O que o anúncio precisa trazer?', ['Clientes novos na região', 'Mensagens no WhatsApp', 'Movimento em dias fracos', 'Venda de um lançamento']] },
  'social-media': { n: 10, t: 'Social media com estratégia', ebook: 'calendario', brinde: 2, social: true,
    dor: ['O que trava as suas postagens?', ['Falta de tempo', 'Falta de ideia', 'Não sei fazer artes e vídeos', 'Posto e não dá resultado']],
    desejo: ['O que você quer do seu perfil?', ['Constância', 'Visual profissional', 'Mais alcance', 'Mais vendas']] },
  'atendimento': { n: 11, t: 'Atendimento e follow up', ebook: 'estrutura', brinde: 12,
    dor: ['Onde os contatos se perdem?', ['Demora para responder', 'Ninguém retoma a conversa', 'Muito contato sem perfil de compra', 'Não temos registro de nada']],
    desejo: ['O que resolveria a sua vida?', ['Resposta automática', 'Controle dos contatos', 'Time comercial com rotina', 'Fechar mais orçamentos']] },
  'base': { n: 12, t: 'Vender para quem já comprou', ebook: 'esteira', brinde: 11,
    dor: ['Como está a sua lista de clientes?', ['Está espalhada', 'Existe, mas não uso', 'Falo só quando lembro', 'Não tenho lista']],
    desejo: ['O que você quer com ela?', ['Recompra', 'Indicações', 'Vender algo novo', 'Aumentar quanto cada cliente deixa']] },
  'esteira': { n: 13, t: 'O próximo produto do seu negócio', ebook: 'esteira', brinde: 12,
    dor: ['Como é a sua oferta hoje?', ['Um único produto ou serviço', 'Vários, sem organização', 'Só venda de valor baixo', 'Só venda cara e demorada']],
    desejo: ['O que você quer criar?', ['Um produto de entrada', 'Uma oferta de maior valor', 'Venda recorrente', 'Combos que façam sentido']] }
};

var CHECKLISTS = { 1: 'Sua empresa no Instagram', 2: 'Instagram que vende', 3: 'O site da sua empresa', 4: 'Site que traz venda',
  5: 'Google Meu Negócio', 6: 'Destravar as vendas', 7: 'Crescer com direcionamento', 8: 'Aprender para vender', 9: 'Anúncios',
  10: 'Social media', 11: 'Atendimento e follow up', 12: 'Base de clientes', 13: 'Esteira de produtos' };

function pg(nome, caminho) { return { nome: nome, url: SITE + caminho + '/' }; }
function chamar(nome, texto) {
  return { nome: nome, url: 'mailto:amandarecria@gmail.com?subject=' + encodeURIComponent(texto), texto: texto, contato: true };
}

var EBOOKS = {
  calendario: pg('E-book Recria Calendário de Conteúdos', 'calendario-de-conteudos'),
  narrativas: pg('Manual de Narrativas Atraentes Que Vendem', 'manual'),
  local: pg('E-book Recria Negócio Local no Digital', 'negocio-local'),
  estrutura: pg('E-book Recria Manual de Estrutura de Negócio', 'estrutura-de-negocio'),
  esteira: pg('E-book Recria Esteira de Produtos', 'esteira-de-produtos'),
  ads: pg('E-book Recria Post', 'post')
};
var OFERTAS = {
  ads: pg('Curso Recria Ads', 'recria-ads'),
  comunidade: pg('Comunidade Recria Business', 'comunidade-recria-business'),
  diagnostico: pg('Diagnóstico Recria (consultoria individual)', 'diagnostico-recria'),
  eupresa: pg('Recria EUpresa: anúncios por semana, sem contrato', 'recria-eupresa'),
  pacote: pg('Pacote de Marketing Inicial', 'pacote-mkt-inicial'),
  copy: chamar('Textos do seu site (copy)', 'Quero a copy do meu site'),
  site: pg('Site feito pela Recria', 'eupresa-site'),
  calendarioPro: chamar('Calendário de conteúdo personalizado', 'Quero o calendário personalizado'),
  social: chamar('Social media Recria', 'Quero o pacote de social media'),
  mentoria: pg('Mentoria Recria', 'mentoria-recria')
};

/* Quiz geral (link sem ?c=): a primeira resposta escolhe o tema e o resto segue como no quiz daquele tema. */
var NECESSIDADES = [
  ['instagram', 'Ainda não tenho Instagram no negócio'], ['instagram-vendas', 'Tenho Instagram, mas ele não vende'],
  ['site', 'Ainda não tenho site'], ['site-vendas', 'Tenho site, mas ele quase não traz contato'],
  ['google', 'Quero aparecer melhor no Google e no mapa'], ['consultoria', 'Minhas vendas travaram e preciso de um plano'],
  ['mentoria', 'Quero crescer com alguém acompanhando de perto'], ['aprender', 'Quero aprender investindo pouco'],
  ['anuncios', 'Quero atrair clientes com anúncios'], ['social-media', 'Meu perfil vive parado por falta de tempo'],
  ['atendimento', 'Demoro para responder e perco oportunidades'], ['base', 'Meus clientes antigos não voltam'],
  ['esteira', 'Tenho poucas opções para oferecer aos clientes']
];

/* Preço de cada oferta, só para ordenar (não aparece na tela). Semana e mês contam pelo valor da parcela.
   copy e calendarioPro não têm preço publicado: posição estimada. */
var PRECOS = [[EBOOKS.calendario, 5], [EBOOKS.local, 10], [EBOOKS.ads, 10], [EBOOKS.esteira, 12], [EBOOKS.estrutura, 37], [EBOOKS.narrativas, 47],
  [OFERTAS.comunidade, 47], [OFERTAS.diagnostico, 67], [OFERTAS.ads, 97], [OFERTAS.eupresa, 100], [OFERTAS.calendarioPro, 200], [OFERTAS.copy, 500],
  [OFERTAS.social, 1000], [OFERTAS.pacote, 1500], [OFERTAS.site, 2000], [OFERTAS.mentoria, 5000]];
PRECOS.forEach(function (x) { x[0].preco = x[1]; });

/* momento 0..3, verba 0..6, jeito 0..2. Devolve o caminho e as indicações, a principal primeiro. */
/* Padrão do resultado: no máximo duas ofertas pagas, da mais barata para a mais cara. O presente vem depois. */
function direcionar(slug, momento, verba, jeito) {
  var r = escolha(slug, momento, verba, jeito);
  r.itens = r.itens.slice(0, 2).sort(function (a, b) { return a.preco - b.preco; });
  return r;
}

function escolha(slug, momento, verba, jeito) {
  var T = TEMAS[slug], e = EBOOKS[T.ebook], o = OFERTAS;
  if (verba === 0) return { caminho: 'Presente gratuito', itens: [] };
  if (verba === 1) return { caminho: 'E-book', itens: [e] };
  if (jeito === 2) {
    if (verba === 2) return { caminho: 'Curso', itens: [e, o.ads] };
    return { caminho: 'Curso', itens: [o.ads, o.comunidade, e] };
  }
  if (jeito === 1) {
    if (verba >= 4 && momento !== 0) return { caminho: 'Mentoria', itens: [o.diagnostico, o.mentoria] };
    return { caminho: 'Consultoria', itens: [o.diagnostico, e] };
  }
  /* quero que façam por mim */
  if (verba === 2) return T.site ? { caminho: 'E-book', itens: [e, o.diagnostico] } : { caminho: 'Tráfego pago', itens: [o.eupresa, e] };
  if (verba === 3) return T.site ? { caminho: 'Site', itens: [o.copy, o.diagnostico] } : { caminho: 'Tráfego pago', itens: [o.eupresa, e] };
  if (verba === 4) {
    if (T.site) return { caminho: 'Site', itens: [o.site, o.eupresa] };
    if (T.social) return { caminho: 'Social media', itens: [o.calendarioPro, o.eupresa] };
    return { caminho: 'Tráfego pago', itens: [o.eupresa, o.diagnostico] };
  }
  if (verba === 5) {
    if (T.site) return { caminho: 'Site', itens: [o.site, o.pacote] };
    if (T.social) return { caminho: 'Social media', itens: [o.social, o.pacote] };
    return { caminho: 'Pacote de marketing', itens: [o.pacote, o.diagnostico] };
  }
  return { caminho: 'Pacote de marketing', itens: T.social ? [o.social, o.pacote, o.mentoria] : [o.pacote, T.site ? o.site : o.social, o.mentoria] };
}

if (typeof module !== 'undefined') module.exports = { NECESSIDADES: NECESSIDADES, TEMAS: TEMAS, direcionar: direcionar, MOMENTOS: MOMENTOS, VERBAS: VERBAS, JEITOS: JEITOS };
if (typeof document !== 'undefined') (function () {
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(location.search);
  var slug = params.get('c');
  var geral = !TEMAS[slug], T, lead, passo = 0, resp = [], perguntas, necessidade;
  var primeira = ['O que mais te incomoda no seu negócio hoje?', NECESSIDADES.map(function (n) { return n[1]; })];
  function montar(novo) {
    slug = novo; T = TEMAS[slug];
    perguntas = [['Qual é o momento do seu negócio?', MOMENTOS], T.dor, T.desejo,
      ['Quanto você consegue investir em marketing hoje?', VERBAS], ['Como você prefere avançar?', JEITOS]];
  }
  if (geral) {
    perguntas = [primeira, null, null, null, null, null];
    $('chamada').textContent = 'Descubra o melhor caminho para o seu negócio. Responda 6 perguntas rápidas e receba uma indicação para o seu momento.';
    document.title = 'Quiz · Agência Recria';
  } else {
    montar(slug);
    $('tema').textContent = T.t;
    document.title = T.t + ' · Quiz Agência Recria';
  }

  function el(tag, texto, classe) { var x = document.createElement(tag); if (texto) x.textContent = texto; if (classe) x.className = classe; return x; }
  function mostrar(id) { ['inicio', 'perguntas', 'resultado'].forEach(function (s) { $(s).hidden = s !== id; }); window.scrollTo(0, 0); }

  /* Texto começando com = + - @ viraria fórmula na planilha. */
  function seguro(v) { return String(v || '').replace(/^[=+\-@\s]+/, ''); }

  function enviar(campos) {
    if (!SCRIPT_URL) return;
    var d = { id: lead.id, quiz: slug, checklist: T.n, nome: seguro(lead.nome), email: seguro(lead.email), whatsapp: seguro(lead.whatsapp),
      consentimento: 'sim', etapa: campos ? 'fim' : 'inicio', utm: seguro((geral ? 'quiz-geral ' : '') + location.search.replace(/^\?/, '')), pagina: location.href };
    for (var c in campos || {}) d[c] = campos[c];
    fetch(SCRIPT_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) }).catch(function () {});
  }

  $('leadForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var nome = $('nome').value.trim(), email = $('email').value.trim(), zap = $('whatsapp').value.trim(), st = $('formStatus');
    var dig = zap.replace(/\D/g, '');
    if (dig.indexOf('55') === 0 && dig.length > 11) dig = dig.slice(2);
    if (nome.length < 2) { st.textContent = 'Informe o seu nome.'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { st.textContent = 'Informe um e-mail válido.'; return; }
    if (dig.length < 10 || dig.length > 11) { st.textContent = 'Informe o WhatsApp com DDD, por exemplo 51 99999-9999.'; return; }
    if (!$('aceite').checked) { st.textContent = 'Marque o aceite para continuar.'; return; }
    st.textContent = '';
    lead = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), nome: nome, email: email, whatsapp: zap };
    if (!geral) enviar();
    if (typeof fbq !== 'undefined') fbq('track', 'Lead');
    mostrar('perguntas'); pergunta();
  });

  function pergunta() {
    var p = perguntas[passo], box = $('opcoes');
    $('contador').textContent = 'Pergunta ' + (passo + 1) + ' de ' + perguntas.length;
    $('pergunta').textContent = p[0];
    box.textContent = '';
    p[1].forEach(function (op, i) {
      var b = el('button', op, 'op'); b.type = 'button';
      b.onclick = function () {
        if (geral && passo === 0) escolher(i); else resp[geral ? passo - 1 : passo] = i;
        passo++; if (passo < perguntas.length) pergunta(); else fim();
      };
      box.appendChild(b);
    });
    $('voltar').hidden = passo === 0;
  }
  /* Trocar de necessidade descarta as respostas do tema anterior. */
  function escolher(i) {
    if (necessidade === i) return;
    necessidade = i; resp = []; montar(NECESSIDADES[i][0]); perguntas.unshift(primeira);
    enviar();
  }
  $('voltar').onclick = function () { passo--; pergunta(); };

  function fim() {
    var r = direcionar(slug, resp[0], resp[3], resp[4]);
    var brinde = 'presentes/checklist-' + (T.brinde < 10 ? '0' : '') + T.brinde + '.pdf';
    var indicado = r.itens.length ? r.itens[0].nome : 'Checklist gratuito: ' + CHECKLISTS[T.brinde];
    enviar({ momento: MOMENTOS[resp[0]], dor: T.dor[1][resp[1]], desejo: T.desejo[1][resp[2]], investimento: VERBAS[resp[3]],
      preferencia: JEITOS[resp[4]], caminho: r.caminho, indicacao: r.itens.length ? r.itens.map(function (x) { return x.nome; }).join(' | ') : indicado });
    $('saudacao').textContent = lead.nome.split(' ')[0] + ', este é o seu direcional';
    $('leitura').textContent = 'Você contou que o seu momento é "' + MOMENTOS[resp[0]].toLowerCase() + '" e que o que você mais quer é "' +
      T.desejo[1][resp[2]].toLowerCase() + '". Com o que você pode investir hoje, este é o caminho que faz mais sentido.';
    var box = $('indicacoes'); box.textContent = '';
    r.itens.forEach(function (x, i) {
      var c = el('div', null, 'card');
      c.appendChild(el('div', i === 0 ? 'Comece por aqui' : 'Se quiser ir além', 'kick'));
      c.appendChild(el('h3', x.nome));
      var a = el('a', x.contato ? 'Falar por e-mail' : 'Quero conhecer', 'btn'); a.href = x.url; a.target = '_blank'; a.rel = 'noopener';
      c.appendChild(a);
      if (x.contato) { var d = el('a', 'ou chamar no Direct @amandarecria', 'direct'); d.href = 'https://ig.me/m/amandarecria'; d.target = '_blank'; d.rel = 'noopener'; c.appendChild(d); }
      box.appendChild(c);
    });
    var g = el('div', null, 'card');
    g.appendChild(el('div', 'Presente para você', 'kick'));
    g.appendChild(el('h3', 'Checklist: ' + CHECKLISTS[T.brinde]));
    var a = el('a', 'Baixar o presente', 'btn'); a.href = brinde; a.target = '_blank'; g.appendChild(a);
    var z = el('a', 'Entrar no grupo gratuito Recriadores', 'direct'); z.href = SITE + 'recriadores-wapp/'; z.target = '_blank'; g.appendChild(z);
    box.appendChild(g);
    mostrar('resultado');
  }
})();
