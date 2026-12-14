const botaoMudarTema = document.querySelector('.mudar-tema');

function mudarTemaEscuro() {
  document.documentElement.dataset.tema = 'escuro';
}

function mudarTemaClaro() {
  document.documentElement.dataset.tema = 'claro';
}

botaoMudarTema.addEventListener('click', () => {
  const tema = document.documentElement.dataset.tema === 'escuro';
  if (estaEscuro) {
    mudarTemaClaro();
  } else {
    mudarTemaEscuro();
  }
});
