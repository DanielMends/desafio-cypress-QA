# desafio-cypress-QA

Projeto de testes automatizados E2E usando Cypress para a loja: http://lojaebac.ebaconline.art.br

## Como executar

Pré-requisitos:
- **Cypress** 
- **Node.js**
- **npm** 

## Instalar dependências:
``bash
npm install

## Abrir runner interativo:
``bash
npm run cypress:open


## Executar em modo headless:
``bash
npm run cypress:run


## Cenários automatizados
- Login válido
- Login inválido
- Pesquisar e abrir detalhe de produto
- Adicionar produto ao carrinho
- Validar item no carrinho
- Remover item do carrinho

## Síntese

- Funcionalidade escolhida: Fluxo de compra um site de e-commerce.

- Escolhi esses cenários por serem críticos para o fluxo principal de compra e facilmente reaproveitáveis em outros testes.

## Cenários escolhidos

1. Login
- Login válido
- Login inválido (senha errada)

2. Produtos
- Pesquisar produto e abrir página de detalhes
- Adicionar produto ao carrinho

3. Carrinho
- Validar produto no carrinho
- Remover produto do carrinho


