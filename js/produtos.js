// Dados dos produtos. O cardápio e o simulador são gerados a partir desta lista,
// então para mudar um preço ou incluir um doce basta editar aqui.
//
// minimo:   quantidade mínima, se o produto for escolhido (0 = sem mínimo)
// multiplo: o produto só é vendido em múltiplos deste número
// Os preços são fictícios.

const PRODUTOS = [
  {
    id: 'brigadeiro',
    nome: 'Brigadeiro gourmet',
    nomeCurto: 'brigadeiro',
    descricao: 'Chocolate belga, granulado especial',
    preco: 2.5,
    unidade: 'unidade',
    minimo: 25,
    multiplo: 25,
    imagem: 'img/brigadeiro.svg',
    alt: 'Três brigadeiros com granulado em forminhas cor-de-rosa',
  },
  {
    id: 'beijinho',
    nome: 'Beijinho',
    nomeCurto: 'beijinho',
    descricao: 'Coco fresco e cravo',
    preco: 2.5,
    unidade: 'unidade',
    minimo: 25,
    multiplo: 25,
    imagem: 'img/beijinho.svg',
    alt: 'Três beijinhos brancos com um cravo no topo, em forminhas cor-de-rosa',
  },
  {
    id: 'bolo-cenoura',
    nome: 'Bolo de cenoura',
    nomeCurto: 'bolo de cenoura',
    descricao: 'Com cobertura de chocolate, 20 cm',
    preco: 65,
    unidade: 'unidade',
    minimo: 0,
    multiplo: 1,
    imagem: 'img/bolo-de-cenoura.svg',
    alt: 'Bolo de cenoura redondo com cobertura de chocolate escorrendo pelas laterais',
  },
  {
    id: 'bolo-fuba',
    nome: 'Bolo de fubá cremoso',
    nomeCurto: 'bolo de fubá',
    descricao: 'Receita da vó, 20 cm',
    preco: 55,
    unidade: 'unidade',
    minimo: 0,
    multiplo: 1,
    imagem: 'img/bolo-de-fuba.svg',
    alt: 'Bolo de fubá dourado, em formato de anel',
  },
  {
    id: 'torta-limao',
    nome: 'Torta de limão',
    nomeCurto: 'torta de limão',
    descricao: 'Merengue maçaricado, 22 cm',
    preco: 80,
    unidade: 'unidade',
    minimo: 0,
    multiplo: 1,
    imagem: 'img/torta-de-limao.svg',
    alt: 'Torta de limão coberta de merengue tostado, com uma fatia de limão ao lado',
  },
  {
    id: 'salgados',
    nome: 'Cento de salgados',
    nomeCurto: 'salgados',
    descricao: 'Coxinha, risole e bolinha de queijo',
    preco: 90,
    unidade: 'cento',
    minimo: 0,
    multiplo: 1,
    imagem: 'img/salgados.svg',
    alt: 'Uma coxinha, um risole e uma bolinha de queijo',
  },
];

// Formata um número como dinheiro: 2.5 vira "R$ 2,50"
const formatoMoeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function formatarMoeda(valor) {
  return formatoMoeda.format(valor);
}

// Texto que explica como o produto é vendido, usado no cardápio e no simulador
function descreverVenda(produto) {
  const artigo = produto.unidade === 'cento' ? 'o' : 'a';
  let texto = `${artigo} ${produto.unidade}`;
  if (produto.minimo > 0) {
    texto += `, mínimo ${produto.minimo}`;
  }
  return texto;
}
