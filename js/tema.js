const botaoMudarTema = document.querySelector('.mudar-tema');
const iconeTema = botaoMudarTema.querySelector('span');

function mudarTemaEscuro() {
  document.documentElement.dataset.tema = 'escuro';
  iconeTema.textContent = 'light_mode';
  botaoMudarTema.setAttribute('aria-label', 'Ativar modo claro');
  localStorage.setItem('docesDaVoNena.tema', 'escuro');
}

function mudarTemaClaro() {
  document.documentElement.dataset.tema = 'claro';
  iconeTema.textContent = 'dark_mode';
  botaoMudarTema.setAttribute('aria-label', 'Ativar modo escuro');
  localStorage.setItem('docesDaVoNena.tema', 'claro');
}

botaoMudarTema.addEventListener('click', () => {
  const estaEscuro = document.documentElement.dataset.tema === 'escuro';
  if (estaEscuro) {
    mudarTemaClaro();
  } else {
    mudarTemaEscuro();
  }
});

const temaSalvo = localStorage.getItem('docesDaVoNena.tema');

if (temaSalvo === 'escuro') {
  mudarTemaEscuro();
} else {
  mudarTemaClaro();
};
