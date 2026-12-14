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

O mais desafiador foi transformar as regras da confeitaria em código: mínimo de 25 docinhos, venda de 25 em 25, cinco dias de antecedência e nada de retirada aos domingos e segundas. Aprendi a calcular em centavos para evitar erros de arredondamento e a tratar datas no fuso local, porque `new Date("2026-12-19")` usa o horário de Greenwich e pode mudar o dia. Também aprendi a separar os dados da apresentação: o cardápio e o simulador nascem da mesma lista de produtos, então um preço muda num lugar só.

## Créditos

Empresa e preços fictícios. Ilustrações em SVG feitas para este projeto.
Desenvolvido por Yasmin Kaefer Bohnen.
