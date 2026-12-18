// ABIR Soluções de TI — script do site
(function () {
  // Ano no rodapé
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // Menu mobile
  var btn = document.querySelector('.btn-menu');
  var menu = document.querySelector('.menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var aberto = menu.classList.toggle('aberto');
      btn.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') menu.classList.remove('aberto');
    });
  }

  // Pré-seleciona o pacote vindo da página inicial (?pacote=...)
  var select = document.getElementById('interesse');
  if (select) {
    var pacote = new URLSearchParams(window.location.search).get('pacote');
    var mapa = { essencial: 0, crescimento: 1, autoridade: 2 };
    if (pacote && pacote in mapa) select.selectedIndex = mapa[pacote];
  }

  // Formulário de contato -> mailto (nenhum dado salvo no site)
  var form = document.getElementById('form-contato');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = document.getElementById('nome').value.trim();
      var empresa = document.getElementById('empresa').value.trim();
      var cidade = document.getElementById('cidade').value.trim();
      var interesse = document.getElementById('interesse').value;
      var mensagem = document.getElementById('mensagem').value.trim();
      var assunto = 'Pedido de proposta — ' + interesse + (empresa ? ' — ' + empresa : '');
      var corpo =
        'Olá, ABIR Soluções de TI!\n\n' +
        'Nome: ' + nome + '\n' +
        (empresa ? 'Empresa: ' + empresa + '\n' : '') +
        (cidade ? 'Cidade/UF: ' + cidade + '\n' : '') +
        'Interesse: ' + interesse + '\n\n' +
        mensagem + '\n';
      window.location.href =
        'mailto:avnerabir@protonmail.com?subject=' + encodeURIComponent(assunto) +
        '&body=' + encodeURIComponent(corpo);
    });
  }
})();


// Newsletter ABIR — colar no fim do script.js (17/12/2026)
// Enquanto o endpoint do Brevo estiver pendente, bloqueia o envio e avisa
// honestamente no idioma da página (nenhum cadastro se perde em silêncio).
(function () {
  document.querySelectorAll('form[data-newsletter]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      var msg = form.querySelector('.msg');
      var email = form.querySelector('input[type="email"]');
      var consent = form.querySelector('input[type="checkbox"]');
      function erro(texto) {
        e.preventDefault();
        if (msg) { msg.textContent = texto; msg.classList.add('erro'); }
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
        erro(form.getAttribute('data-msg-email') || 'Confira o e-mail digitado.');
        if (email) email.focus();
        return;
      }
      if (!consent || !consent.checked) {
        erro(form.getAttribute('data-msg-consent') || 'Marque a caixa de consentimento para continuar.');
        if (consent) consent.focus();
        return;
      }
      if ((form.getAttribute('action') || '').indexOf('PENDENTE') !== -1) {
        erro(form.getAttribute('data-msg-pending') || 'O cadastro abre em breve. Tente novamente em alguns dias.');
        return;
      }
      if (msg) { msg.classList.remove('erro'); msg.textContent = form.getAttribute('data-msg-ok') || 'Obrigado! Confira seu e-mail para confirmar.'; }
      // Envio normal para o Brevo (double opt-in confirma por e-mail).
    });
  });
})();
