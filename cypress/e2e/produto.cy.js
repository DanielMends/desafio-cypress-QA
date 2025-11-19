describe('Produtos EBAC', () => {
  it('Pesquisar e abrir detalhe do produto', () => {
    cy.visit('/produtos/')
    cy.get('.products .product').first().find('a').first().click()
    cy.get('.product_title').should('be.visible')
  })

  it('Adicionar produto ao carrinho', () => {
    cy.escolherProduto()
    cy.validarProdutoNoCarrinhoComSucesso()
  })
})
