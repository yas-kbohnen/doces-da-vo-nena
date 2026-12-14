# 🧁 Doces da Vó Nena

Site de uma página para uma confeitaria fictícia, com um simulador de encomendas que calcula o total e valida as regras do pedido.

🔗 **Acesse:** https://yas-kbohnen.github.io/doces-da-vo-nena/

![Prévia do site](img/preview.png)

## Funcionalidades

- Layout responsivo (mobile first), com menu que abre no celular
- Cardápio gerado a partir de uma lista de produtos em JavaScript
- Simulador de encomendas com total em tempo real
- Regras de negócio: quantidades mínimas, múltiplos de 25, 5 dias de antecedência e desconto acima de R$ 300
- Validação de formulário com mensagens de erro e máscara de telefone
- Último pedido salvo no navegador (localStorage)

## Tecnologias

HTML5 · CSS3 (Grid, Flexbox, variáveis) · JavaScript

## Como rodar

Baixe o repositório e abra o `index.html` no navegador. Não precisa instalar nada.

## Estrutura

```
doces-da-vo-nena/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── produtos.js     (a lista de produtos e a formatação de preços)
│   ├── menu.js         (menu responsivo)
│   ├── cardapio.js     (cards do cardápio gerados a partir da lista)
│   └── encomenda.js    (simulador, regras, validação)
├── img/
└── README.md
```

## Aprendizados

[Escreva 2 ou 3 frases suas: o que foi mais desafiador e o que você aprendeu.]

## Créditos

Empresa e preços fictícios. Ilustrações em SVG feitas para este projeto.
Desenvolvido por Yasmin Kaefer Bohnen.
