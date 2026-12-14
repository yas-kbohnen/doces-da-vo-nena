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
- Modo claro/escuro que segue o tema do sistema e lembra a escolha da pessoa, sem piscar ao carregar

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
│   ├── encomenda.js    (simulador, regras, validação)
│   └── tema.js         (modo claro/escuro)
├── img/
└── README.md
```

## Destaques técnicos

- As regras da confeitaria viraram código: mínimo de 25 docinhos, venda de 25 em 25, cinco dias de antecedência e nada de retirada aos domingos e segundas.
- Os valores são calculados em centavos, para evitar erros de arredondamento.
- As datas são tratadas no fuso local, porque `new Date("2026-12-19")` usa o horário de Greenwich e pode mudar o dia.
- Dados separados da apresentação: o cardápio e o simulador nascem da mesma lista de produtos, então um preço muda num lugar só.

## Como foi feito

Este projeto foi desenvolvido com auxílio de IA (Claude). Fiz o planejamento do site e das regras de negócio, escrevi e revisei os textos, testei o funcionamento e publiquei no GitHub Pages. A base do código foi gerada com a IA, e estou estudando cada parte para evoluir o projeto com melhorias minhas.

### Modo claro/escuro (implementado por mim)

Foi a primeira melhoria que fiz por conta própria, com a IA apenas revisando e tirando dúvidas:

- Segue o tema do sistema (`prefers-color-scheme`) até a pessoa escolher um, e depois lembra a escolha (`localStorage`).
- Um script curto no `<head>` aplica o tema antes de a página aparecer, o que evita a "piscada" do tema claro.
- Funciona mesmo sem acesso ao `localStorage` (`try/catch`) e ignora valores inválidos salvos.
- As cores ficam em variáveis CSS nomeadas pela função, e o `color-scheme` adapta os controles nativos, como o calendário.
- O botão é acessível: o `aria-label` muda conforme o tema, o foco aparece na navegação pelo teclado e o efeito de hover só vale em aparelhos com mouse.

## Créditos

Empresa e preços fictícios. Ilustrações em SVG geradas para este projeto.
Desenvolvido por Yasmin Kaefer Bohnen, com auxílio do Claude (IA).
