// Menu responsivo: no celular, o botão hambúrguer abre e fecha a lista de links.

const botaoMenu = document.querySelector('.menu-botao');
const menu = document.querySelector('#menu-principal');

function abrirMenu() {
  menu.classList.add('menu--aberto');
  botaoMenu.setAttribute('aria-expanded', 'true');
  botaoMenu.setAttribute('aria-label', 'Fechar menu');
}

function fecharMenu() {
  menu.classList.remove('menu--aberto');
  botaoMenu.setAttribute('aria-expanded', 'false');
  botaoMenu.setAttribute('aria-label', 'Abrir menu');
}

botaoMenu.addEventListener('click', () => {
  const estaAberto = botaoMenu.getAttribute('aria-expanded') === 'true';
  if (estaAberto) {
    fecharMenu();
  } else {
    abrirMenu();
  }
});

// Fecha o menu ao escolher uma seção
menu.addEventListener('click', (evento) => {
  if (evento.target.closest('a')) {
    fecharMenu();
  }
});

// Fecha o menu com a tecla Esc e devolve o foco ao botão
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && menu.classList.contains('menu--aberto')) {
    fecharMenu();
    botaoMenu.focus();
  }
});
