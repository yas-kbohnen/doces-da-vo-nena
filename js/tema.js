const botaoMudarTema = document.querySelector('.mudar-tema');
const iconeTema = botaoMudarTema.querySelector('span');

function aplicarTema(tema) {
  const estaEscuro = tema === 'escuro';

  document.documentElement.dataset.tema = tema;
  iconeTema.textContent = estaEscuro ? 'light_mode' : 'dark_mode';
  botaoMudarTema.setAttribute('aria-label', estaEscuro ? 'Ativar modo claro' : 'Ativar modo escuro');
}

botaoMudarTema.addEventListener('click', () => {
  const estaEscuro = document.documentElement.dataset.tema === 'escuro';
  const novoTema = estaEscuro ? 'claro' : 'escuro';

  aplicarTema(novoTema);
  localStorage.setItem('docesDaVoNena.tema', novoTema);
});

const temaSalvo = localStorage.getItem('docesDaVoNena.tema');

if (temaSalvo === 'escuro') {
  aplicarTema('escuro');
}
