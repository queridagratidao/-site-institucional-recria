/* Aplicação para a Mentoria Recria. As respostas vão para a planilha do quiz, aba "07 Mentoria".
   QUANDO AS 3 VAGAS DO MÊS FECHAREM: preencher MES_FECHADO com o mês (ex.: '2026-12') e publicar.
   No mês seguinte a condição especial reabre sozinha. */
var MES_FECHADO = '';
var HOTMART = 'https://pay.hotmart.com/L107955319E';
var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby9760ZXnIre0fVUjAOh5C8ghZDP2P2LnIASPx90gmYKzBxvuARFa3h17YXEPnbDxOuvg/exec';

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var lead, passo = 0, resp = [];
  var agora = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Cuiaba' }).slice(0, 7);
  var aberta = MES_FECHADO !== agora;
  var perguntas = [
    ['Qual é o momento do seu negócio?', ['Estou começando agora', 'Já vendo, mas sem constância', 'Vendo bem e quero crescer', 'Quero expandir com novas ofertas ou equipe']],
    ['O que mais te incomoda no seu negócio hoje?', ['Não sei qual é o próximo passo', 'Vendo, mas sem previsibilidade', 'Tudo depende de mim', 'Não consigo colocar o plano em prática']],
    ['O que você quer alcançar com a mentoria?', ['Vender com constância', 'Criar uma oferta que ganhe escala', 'Organizar marketing e comercial', 'Expandir o negócio']],
    ['Quando você quer começar?', ['Agora', 'Nos próximos 30 dias', 'Daqui a alguns meses']]
  ];

  function el(tag, texto, classe) { var x = document.createElement(tag); if (texto) x.textContent = texto; if (classe) x.className = classe; return x; }
  function mostrar(id) { ['inicio', 'perguntas', 'resultado'].forEach(function (s) { $(s).hidden = s !== id; }); window.scrollTo(0, 0); }
  function seguro(v) { return String(v || '').replace(/^[=+\-@\s]+/, ''); }
  function enviar(campos) {
    var d = { id: lead.id, quiz: 'mentoria', nome: seguro(lead.nome), email: seguro(lead.email), whatsapp: seguro(lead.whatsapp), consentimento: 'sim',
      etapa: campos ? 'fim' : 'inicio', utm: seguro('aplicacao-mentoria ' + location.search.replace(/^\?/, '')), pagina: location.href };
    for (var c in campos || {}) d[c] = campos[c];
    fetch(SCRIPT_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) }).catch(function () {});
  }
  function registro(caminho) {
    return { momento: perguntas[0][1][resp[0]], dor: perguntas[1][1][resp[1]], desejo: perguntas[2][1][resp[2]], investimento: '',
      preferencia: 'Começar: ' + perguntas[3][1][resp[3]], caminho: caminho, indicacao: aberta ? 'Vagas especiais abertas' : 'Vagas especiais fechadas no mês' };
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
    enviar();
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
      b.onclick = function () { resp[passo] = i; passo++; if (passo < perguntas.length) pergunta(); else fim(); };
      box.appendChild(b);
    });
    $('voltar').hidden = passo === 0;
  }
  $('voltar').onclick = function () { passo--; pergunta(); };

  function cartao(etiqueta, titulo, texto, botao, caminho) {
    var c = el('div', null, 'card');
    c.appendChild(el('div', etiqueta, 'kick'));
    c.appendChild(el('h3', titulo));
    c.appendChild(el('p', texto));
    var a = el('a', botao, 'btn'); a.href = HOTMART; a.rel = 'noopener';
    a.addEventListener('click', function () { enviar(registro(caminho)); if (typeof fbq !== 'undefined') fbq('track', 'InitiateCheckout'); });
    c.appendChild(a);
    $('indicacoes').appendChild(c);
  }

  function fim() {
    enviar(registro('Aplicação enviada'));
    $('saudacao').textContent = lead.nome.split(' ')[0] + ', recebemos a sua aplicação';
    $('leitura').textContent = aberta ? 'As vagas com condição especial deste mês ainda estão abertas. São 3 por mês.'
      : 'As 3 vagas com condição especial deste mês já foram preenchidas. A mentoria continua disponível.';
    $('indicacoes').textContent = '';
    if (aberta) cartao('Condição especial', 'Mentoria com site e tráfego pago', 'Site completo e 3 meses de tráfego pago de presente. A verba dos anúncios é sua. Em até 12x no cartão.', 'Quero a condição especial', 'Escolheu: condição especial');
    cartao(aberta ? 'Se preferir' : 'Disponível agora', 'Mentoria Recria', 'Acompanhamento individual, sem site e sem tráfego pago inclusos. Em até 12x no cartão.', 'Quero a mentoria', 'Escolheu: mentoria normal');
    mostrar('resultado');
  }
})();
