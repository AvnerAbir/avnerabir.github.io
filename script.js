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
