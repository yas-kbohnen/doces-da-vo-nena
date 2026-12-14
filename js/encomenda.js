// Simulador de encomendas: monta o pedido, calcula o total em tempo real,
// valida as regras de negócio e guarda o último pedido no navegador.

// ---------- Regras do negócio ----------
const VALOR_PARA_DESCONTO = 300;   // desconto em pedidos acima deste valor
const PERCENTUAL_DESCONTO = 0.1;   // 10%
const DIAS_DE_ANTECEDENCIA = 5;
const DIAS_FECHADOS = [0, 1];      // getDay(): 0 = domingo, 1 = segunda
const LIMITE_OBSERVACOES = 200;
const CHAVE_STORAGE = 'docesDaVoNena.ultimoPedido';

const FORMAS_DE_PAGAMENTO = {
  pix: 'Pix',
  cartao: 'Cartão',
  dinheiro: 'Dinheiro',
};

const DIAS_DA_SEMANA = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];

// ---------- Elementos da página ----------
const form = document.querySelector('#form-encomenda');
const listaItens = document.querySelector('#lista-itens');
const erroItens = document.querySelector('#erro-itens');
const campoNome = document.querySelector('#nome');
const campoTelefone = document.querySelector('#telefone');
const campoData = document.querySelector('#data');
const campoObservacoes = document.querySelector('#observacoes');
const contadorObservacoes = document.querySelector('#contador-observacoes');
const opcoesPagamento = form.querySelectorAll('input[name="pagamento"]');
const dicaData = document.querySelector('#dica-data');
const dicaDesconto = document.querySelector('#dica-desconto');
const caixaResumo = document.querySelector('#resumo');

// ---------- Funções de apoio ----------

// Trabalhar em centavos evita erros de arredondamento (0,1 + 0,2 !== 0,3 em JS)
function emCentavos(valor) {
  return Math.round(valor * 100);
}

function hojeSemHorario() {
  const hoje = new Date();
  return new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
}

function somarDias(data, dias) {
  const nova = new Date(data);
  nova.setDate(nova.getDate() + dias);
  return nova;
}

// "2026-12-19" -> Date (no fuso local; new Date("2026-12-19") usaria UTC)
function lerDataDoCampo(texto) {
  const partes = texto.split('-').map(Number);
  if (partes.length !== 3 || partes.some(Number.isNaN)) return null;
  const [ano, mes, dia] = partes;
  const data = new Date(ano, mes - 1, dia);
  // Confere se a data existe de verdade (ex.: 31/02 não existe)
  if (data.getFullYear() !== ano || data.getMonth() !== mes - 1 || data.getDate() !== dia) return null;
  return data;
}

// Date -> "2026-12-19" (formato que o <input type="date"> entende)
function paraValorDoCampo(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

// "2026-12-19" -> "19/12/2026"
function formatarData(texto) {
  const [ano, mes, dia] = texto.split('-');
  return `${dia}/${mes}/${ano}`;
}

// Impede que o texto digitado pelo cliente vire HTML no resumo
function escaparHtml(texto) {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// ---------- Montagem da lista de doces ----------

function criarItem(produto) {
  const item = document.createElement('div');
  item.className = 'item';
  item.innerHTML = `
    <div class="item__info">
      <label class="item__nome" for="qtd-${produto.id}">${produto.nome}</label>
      <span class="item__regra">${formatarMoeda(produto.preco)} ${descreverVenda(produto)}${produto.multiplo > 1 ? `, de ${produto.multiplo} em ${produto.multiplo}` : ''}</span>
    </div>
    <div class="item__controle">
      <button class="btn-qtd" type="button" data-acao="diminuir" data-id="${produto.id}" aria-label="Diminuir ${produto.nome}">−</button>
      <input class="item__qtd" type="number" id="qtd-${produto.id}" data-id="${produto.id}"
        value="0" min="0" step="${produto.multiplo}" inputmode="numeric" aria-describedby="erro-${produto.id}">
      <button class="btn-qtd" type="button" data-acao="aumentar" data-id="${produto.id}" aria-label="Aumentar ${produto.nome}">+</button>
    </div>
    <output class="item__subtotal" id="subtotal-${produto.id}" for="qtd-${produto.id}">${formatarMoeda(0)}</output>
    <p class="erro" id="erro-${produto.id}"></p>
  `;
  return item;
}

PRODUTOS.forEach((produto) => {
  listaItens.appendChild(criarItem(produto));
});

function campoQuantidade(id) {
  return document.querySelector(`#qtd-${id}`);
}

// Lê a quantidade digitada. Campo vazio conta como zero.
function lerQuantidade(id) {
  const valor = campoQuantidade(id).value.trim();
  return valor === '' ? 0 : Number(valor);
}

// ---------- Cálculo ----------

function calcularPedido() {
  const itens = [];
  let subtotalCentavos = 0;

  PRODUTOS.forEach((produto) => {
    const quantidade = lerQuantidade(produto.id);
    // Quantidades inválidas (negativas, decimais) não entram na conta
    const quantidadeValida = Number.isInteger(quantidade) && quantidade > 0 ? quantidade : 0;
    const centavos = emCentavos(produto.preco) * quantidadeValida;

    subtotalCentavos += centavos;
    if (quantidadeValida > 0) {
      itens.push({
        id: produto.id,
        nome: produto.nome,
        quantidade: quantidadeValida,
        subtotal: centavos / 100,
      });
    }
  });

  const temDesconto = subtotalCentavos > VALOR_PARA_DESCONTO * 100;
  const descontoCentavos = temDesconto ? Math.round(subtotalCentavos * PERCENTUAL_DESCONTO) : 0;

  return {
    itens,
    subtotal: subtotalCentavos / 100,
    desconto: descontoCentavos / 100,
    total: (subtotalCentavos - descontoCentavos) / 100,
  };
}

function atualizarTotais() {
  PRODUTOS.forEach((produto) => {
    const quantidade = lerQuantidade(produto.id);
    const quantidadeValida = Number.isInteger(quantidade) && quantidade > 0 ? quantidade : 0;
    document.querySelector(`#subtotal-${produto.id}`).textContent =
      formatarMoeda((emCentavos(produto.preco) * quantidadeValida) / 100);
  });

  const pedido = calcularPedido();
  document.querySelector('#valor-subtotal').textContent = formatarMoeda(pedido.subtotal);
  document.querySelector('#valor-desconto').textContent = `− ${formatarMoeda(pedido.desconto)}`;
  document.querySelector('#valor-total').textContent = formatarMoeda(pedido.total);
  document.querySelector('#linha-desconto').hidden = pedido.desconto === 0;

  if (pedido.desconto > 0) {
    dicaDesconto.textContent = 'Oba! Você ganhou 10% de desconto.';
  } else if (pedido.subtotal > 0) {
    const falta = VALOR_PARA_DESCONTO - pedido.subtotal;
    dicaDesconto.textContent = `Faltam ${formatarMoeda(falta)} para ganhar 10% de desconto (pedidos acima de ${formatarMoeda(VALOR_PARA_DESCONTO)}).`;
  } else {
    dicaDesconto.textContent = `Pedidos acima de ${formatarMoeda(VALOR_PARA_DESCONTO)} ganham 10% de desconto.`;
  }
}

// ---------- Validações (cada uma devolve a mensagem de erro, ou '' se estiver tudo certo) ----------

function validarItem(produto) {
  const quantidade = lerQuantidade(produto.id);

  if (!Number.isInteger(quantidade) || quantidade < 0) {
    return 'Informe uma quantidade válida (número inteiro, sem vírgula).';
  }
  if (quantidade === 0) return '';
  if (quantidade < produto.minimo) {
    return `Mínimo de ${produto.minimo} unidades de ${produto.nomeCurto}.`;
  }
  if (quantidade % produto.multiplo !== 0) {
    return `Docinhos são vendidos de ${produto.multiplo} em ${produto.multiplo}.`;
  }
  return '';
}

function validarPedidoVazio() {
  return calcularPedido().itens.length === 0 ? 'Escolha pelo menos um doce.' : '';
}

function validarNome() {
  const nome = campoNome.value.trim();
  if (nome === '') return 'Informe seu nome.';
  const letras = nome.match(/\p{L}/gu) || [];
  if (letras.length < 3) return 'O nome precisa ter pelo menos 3 letras.';
  return '';
}

function validarTelefone() {
  const telefone = campoTelefone.value.trim();
  if (telefone === '') return 'Informe seu telefone.';
  if (!/^\(\d{2}\) \d{5}-\d{4}$/.test(telefone)) return 'Use o formato (00) 00000-0000.';
  return '';
}

function primeiraDataPossivel() {
  return somarDias(hojeSemHorario(), DIAS_DE_ANTECEDENCIA);
}

function validarData() {
  if (campoData.value === '') return 'Escolha a data de retirada.';

  const data = lerDataDoCampo(campoData.value);
  if (!data) return 'Informe uma data válida.';
  if (data < primeiraDataPossivel()) {
    return `Encomendas precisam de ${DIAS_DE_ANTECEDENCIA} dias de antecedência.`;
  }
  if (DIAS_FECHADOS.includes(data.getDay())) {
    return 'Não abrimos aos domingos e segundas.';
  }
  return '';
}

function validarPagamento() {
  return form.querySelector('input[name="pagamento"]:checked') ? '' : 'Escolha a forma de pagamento.';
}

function validarObservacoes() {
  return campoObservacoes.value.length > LIMITE_OBSERVACOES
    ? `As observações podem ter até ${LIMITE_OBSERVACOES} caracteres.`
    : '';
}

// ---------- Exibição dos erros ----------

// Mostra (ou limpa) a mensagem embaixo do campo e marca o campo como inválido
function mostrarErro(campo, elementoErro, mensagem) {
  elementoErro.textContent = mensagem;
  if (mensagem) {
    campo.setAttribute('aria-invalid', 'true');
  } else {
    campo.removeAttribute('aria-invalid');
  }
  return mensagem === '';
}

function conferirItem(produto) {
  return mostrarErro(campoQuantidade(produto.id), document.querySelector(`#erro-${produto.id}`), validarItem(produto));
}

function conferirPedidoVazio() {
  erroItens.textContent = validarPedidoVazio();
  return erroItens.textContent === '';
}

function conferirNome() {
  return mostrarErro(campoNome, document.querySelector('#erro-nome'), validarNome());
}

function conferirTelefone() {
  return mostrarErro(campoTelefone, document.querySelector('#erro-telefone'), validarTelefone());
}

function conferirData() {
  return mostrarErro(campoData, document.querySelector('#erro-data'), validarData());
}

function conferirPagamento() {
  const mensagem = validarPagamento();
  document.querySelector('#erro-pagamento').textContent = mensagem;
  opcoesPagamento.forEach((opcao) => {
    if (mensagem) opcao.setAttribute('aria-invalid', 'true');
    else opcao.removeAttribute('aria-invalid');
  });
  return mensagem === '';
}

function conferirObservacoes() {
  return mostrarErro(campoObservacoes, document.querySelector('#erro-observacoes'), validarObservacoes());
}

// Valida tudo e devolve o primeiro campo com erro (ou null se estiver tudo certo).
// A ordem da lista é a ordem em que os campos aparecem na tela.
function validarTudo() {
  const verificacoes = [
    ...PRODUTOS.map((produto) => ({ valido: conferirItem(produto), campo: campoQuantidade(produto.id) })),
    { valido: conferirPedidoVazio(), campo: campoQuantidade(PRODUTOS[0].id) },
    { valido: conferirNome(), campo: campoNome },
    { valido: conferirTelefone(), campo: campoTelefone },
    { valido: conferirData(), campo: campoData },
    { valido: conferirPagamento(), campo: opcoesPagamento[0] },
    { valido: conferirObservacoes(), campo: campoObservacoes },
  ];

  const primeiroErro = verificacoes.find((verificacao) => !verificacao.valido);
  return primeiroErro ? primeiroErro.campo : null;
}

// ---------- Quantidades: botões + e −, digitação e botão do cardápio ----------

function mudarQuantidade(id, direcao) {
  const produto = PRODUTOS.find((p) => p.id === id);
  const campo = campoQuantidade(id);
  const atual = Math.max(0, Math.floor(lerQuantidade(id)) || 0);
  let nova;

  if (direcao > 0) {
    // Do zero, o primeiro clique já vai para o mínimo (25 nos docinhos)
    // Se o valor digitado estava "torto" (ex.: 30), vai para o próximo múltiplo (50)
    nova = Math.floor(atual / produto.multiplo) * produto.multiplo + produto.multiplo;
    if (nova < produto.minimo) nova = produto.minimo;
  } else {
    nova = Math.floor((atual - 1) / produto.multiplo) * produto.multiplo;
    if (nova < produto.minimo) nova = 0;
  }

  campo.value = Math.max(0, nova);
  atualizarTotais();
  conferirItem(produto);
  if (erroItens.textContent) conferirPedidoVazio();
}

listaItens.addEventListener('click', (evento) => {
  const botao = evento.target.closest('[data-acao]');
  if (!botao) return;
  mudarQuantidade(botao.dataset.id, botao.dataset.acao === 'aumentar' ? 1 : -1);
});

// Enquanto digita: recalcula na hora
listaItens.addEventListener('input', (evento) => {
  if (!evento.target.matches('.item__qtd')) return;
  atualizarTotais();
  // Se o campo já estava com erro, confere de novo para o erro sumir assim que for corrigido
  if (evento.target.getAttribute('aria-invalid') === 'true') {
    conferirItem(PRODUTOS.find((p) => p.id === evento.target.dataset.id));
  }
  if (erroItens.textContent) conferirPedidoVazio();
});

// Ao sair do campo: mostra o erro, se houver
listaItens.addEventListener('change', (evento) => {
  if (!evento.target.matches('.item__qtd')) return;
  conferirItem(PRODUTOS.find((p) => p.id === evento.target.dataset.id));
});

// Botão "Adicionar" dos cards do cardápio (veja js/cardapio.js)
document.addEventListener('adicionar-produto', (evento) => {
  const id = evento.detail.id;
  mudarQuantidade(id, 1);
  const campo = campoQuantidade(id);
  campo.closest('.item').scrollIntoView({ behavior: 'smooth', block: 'center' });
  campo.focus({ preventScroll: true });
});

// ---------- Dados do cliente ----------

// Máscara do telefone: "11987654321" vira "(11) 98765-4321" enquanto digita
function mascararTelefone(valor) {
  const numeros = valor.replace(/\D/g, '').slice(0, 11);
  if (numeros.length === 0) return '';
  if (numeros.length <= 2) return `(${numeros}`;
  if (numeros.length <= 7) return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
}

campoTelefone.addEventListener('input', () => {
  campoTelefone.value = mascararTelefone(campoTelefone.value);
  if (campoTelefone.getAttribute('aria-invalid') === 'true') conferirTelefone();
});

// Contador de caracteres das observações
function atualizarContador() {
  const total = campoObservacoes.value.length;
  contadorObservacoes.textContent = `${total}/${LIMITE_OBSERVACOES} caracteres`;
  contadorObservacoes.classList.toggle('contador--limite', total >= LIMITE_OBSERVACOES);
}

campoObservacoes.addEventListener('input', atualizarContador);

// Data: o calendário já começa na primeira data possível
const primeiraData = primeiraDataPossivel();
campoData.min = paraValorDoCampo(primeiraData);
dicaData.textContent = `A partir de ${formatarData(campoData.min)}, de terça a sábado (${DIAS_DE_ANTECEDENCIA} dias de antecedência).`;

// Ao sair de um campo, mostra o erro dele; enquanto corrige, o erro some assim que fica certo
[
  [campoNome, conferirNome],
  [campoTelefone, conferirTelefone],
  [campoData, conferirData],
].forEach(([campo, conferir]) => {
  campo.addEventListener('blur', () => {
    if (campo.value.trim() !== '') conferir();
  });
  campo.addEventListener('input', () => {
    if (campo.getAttribute('aria-invalid') === 'true') conferir();
  });
});

campoData.addEventListener('change', conferirData);

opcoesPagamento.forEach((opcao) => {
  opcao.addEventListener('change', conferirPagamento);
});

// ---------- Resumo e localStorage ----------

function salvarPedido(pedido) {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pedido));
  } catch (erro) {
    // Navegação anônima ou armazenamento cheio: o resumo aparece mesmo assim
    console.warn('Não foi possível salvar o pedido no navegador.', erro);
  }
}

function carregarPedido() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE);
    return salvo ? JSON.parse(salvo) : null;
  } catch (erro) {
    return null;
  }
}

function limparPedido() {
  try {
    localStorage.removeItem(CHAVE_STORAGE);
  } catch (erro) {
    // nada a fazer
  }
  caixaResumo.hidden = true;
  caixaResumo.innerHTML = '';
}

function mostrarResumo(pedido, titulo) {
  const data = lerDataDoCampo(pedido.data);
  const diaDaSemana = data ? ` (${DIAS_DA_SEMANA[data.getDay()]})` : '';

  const linhasItens = pedido.itens.map((item) => `
    <tr>
      <td>${escaparHtml(item.nome)}</td>
      <td>${item.quantidade}</td>
      <td>${formatarMoeda(item.subtotal)}</td>
    </tr>
  `).join('');

  const linhaDesconto = pedido.desconto > 0 ? `
    <tr>
      <th scope="row" colspan="2">Desconto (10%)</th>
      <td>− ${formatarMoeda(pedido.desconto)}</td>
    </tr>
  ` : '';

  const observacoes = pedido.observacoes ? `
    <dt>Observações</dt>
    <dd>${escaparHtml(pedido.observacoes)}</dd>
  ` : '';

  caixaResumo.innerHTML = `
    <h3 class="resumo__titulo">${titulo}</h3>
    <table class="resumo__tabela">
      <caption class="visualmente-oculto">Itens do pedido</caption>
      <thead>
        <tr><th scope="col">Doce</th><th scope="col">Qtd.</th><th scope="col">Subtotal</th></tr>
      </thead>
      <tbody>${linhasItens}</tbody>
      <tfoot>
        <tr>
          <th scope="row" colspan="2">Subtotal</th>
          <td>${formatarMoeda(pedido.subtotal)}</td>
        </tr>
        ${linhaDesconto}
        <tr class="resumo__total">
          <th scope="row" colspan="2">Total</th>
          <td>${formatarMoeda(pedido.total)}</td>
        </tr>
      </tfoot>
    </table>
    <dl class="resumo__dados">
      <dt>Retirada</dt>
      <dd>${formatarData(pedido.data)}${diaDaSemana}</dd>
      <dt>Pagamento</dt>
      <dd>${escaparHtml(FORMAS_DE_PAGAMENTO[pedido.pagamento] || pedido.pagamento)}, na retirada</dd>
      <dt>Nome</dt>
      <dd>${escaparHtml(pedido.nome)}</dd>
      <dt>Telefone</dt>
      <dd>${escaparHtml(pedido.telefone)}</dd>
      ${observacoes}
    </dl>
    <button class="botao botao--secundario" type="button" id="botao-limpar">Limpar último pedido</button>
  `;

  caixaResumo.hidden = false;
  document.querySelector('#botao-limpar').addEventListener('click', limparPedido);
}

// ---------- Envio do formulário ----------

form.addEventListener('submit', (evento) => {
  evento.preventDefault(); // o site é uma simulação: nada é enviado

  const campoComErro = validarTudo();
  if (campoComErro) {
    campoComErro.focus();
    return;
  }

  const pedido = {
    ...calcularPedido(),
    nome: campoNome.value.trim(),
    telefone: campoTelefone.value,
    data: campoData.value,
    pagamento: form.querySelector('input[name="pagamento"]:checked').value,
    observacoes: campoObservacoes.value.trim(),
    feitoEm: new Date().toISOString(),
  };

  salvarPedido(pedido);
  mostrarResumo(pedido, 'Encomenda simulada com sucesso!');
  caixaResumo.focus();
});

// ---------- Ao abrir a página ----------

atualizarTotais();
atualizarContador();

const ultimoPedido = carregarPedido();
if (ultimoPedido && Array.isArray(ultimoPedido.itens)) {
  mostrarResumo(ultimoPedido, 'Seu último pedido');
}
