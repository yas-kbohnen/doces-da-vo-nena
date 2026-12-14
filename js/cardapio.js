// Gera os cards do cardápio a partir da lista PRODUTOS (js/produtos.js).

const listaCardapio = document.querySelector('#lista-cardapio');

function criarCard(produto) {
  const item = document.createElement('li');
  item.className = 'card';
  item.innerHTML = `
    <img class="card__imagem" src="${produto.imagem}" alt="${produto.alt}" width="400" height="300" loading="lazy">
    <div class="card__corpo">
      <h3 class="card__nome">${produto.nome}</h3>
      <p class="card__descricao">${produto.descricao}</p>
      <div class="card__rodape">
        <p class="card__preco">
          ${formatarMoeda(produto.preco)}
          <span class="card__unidade">${descreverVenda(produto)}</span>
        </p>
        <button class="botao" type="button" data-produto="${produto.id}">
          Adicionar <span class="visualmente-oculto">${produto.nome} à encomenda</span>
        </button>
      </div>
    </div>
  `;
  return item;
}

PRODUTOS.forEach((produto) => {
  listaCardapio.appendChild(criarCard(produto));
});

// O botão "Adicionar" avisa o simulador (js/encomenda.js) qual produto foi escolhido
listaCardapio.addEventListener('click', (evento) => {
  const botao = evento.target.closest('[data-produto]');
  if (!botao) return;

  document.dispatchEvent(
    new CustomEvent('adicionar-produto', { detail: { id: botao.dataset.produto } })
  );
});
