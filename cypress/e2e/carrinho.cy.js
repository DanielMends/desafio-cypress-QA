describe('Carrinho EBAC', () => {

  beforeEach(() => {
    cy.adicionarProdutoNoCarrinho()
  })

  it('Validar produto no carrinho', () => {
    cy.get('.woocommerce-message').should('be.visible')
    cy.get('.woocommerce-message > .button').click()

    cy.url().should('contain', '/carrinho')

    // Valida se o produto chegou ao carrinho
    cy.get('.product-name').should('contain', 'Aero Daily Fitness Tee')

    // Valida quantidade inicial
    cy.get('.input-text.qty').should('have.value', '1')
  })

  it('Aumentar quantidade no carrinho', () => {
    cy.get('.woocommerce-message > .button').click()

    // Aumenta quantidade
    cy.get('.plus').click()

    // Valida aumento de itens no carrinho
    cy.get('.quantity > .input-text').should('have.value', '2')
  })

  it('Remover item do carrinho', () => {
    cy.get('.woocommerce-message > .button').click()
    cy.url().should('contain', '/carrinho')

    cy.get('.cart_item > .product-remove').click()

    // Verifica carrinho vazio
    cy.contains('Seu carrinho está vazio').should('be.visible')
  })

})



