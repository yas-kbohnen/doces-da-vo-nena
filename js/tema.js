const botaoMudarTema = document.querySelector('.mudar-tema');
const iconeTema = botaoMudarTema.querySelector('span');

function salvarTema(tema) {
  try {
    localStorage.setItem('docesDaVoNena.tema', tema);
  } catch (erro) {
    // sem localStorage: o tema muda, só não fica salvo
  }
}

function lerTemaSalvo() {
  try {
    return localStorage.getItem('docesDaVoNena.tema');
  } catch (erro) {
    return null;
  }
}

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
  salvarTema(novoTema);
});

const temaSalvo = lerTemaSalvo();
const sistemaEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;

let temaInicial = temaSalvo;

if (temaInicial === null) {
  temaInicial = sistemaEscuro ? 'escuro' : 'claro';
}

if (temaInicial === 'escuro') {
  aplicarTema('escuro');
}
