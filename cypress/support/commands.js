import body from "../fixtures/massaLogin.json"

Cypress.Commands.add('loginUI', (username, password) => {
  cy.visit('/minha-conta/')
  cy.get('#username').type(username)
  cy.get('#password').type(password)
  cy.get('.woocommerce-form .button').click()
});

Cypress.Commands.add('escolherProduto',() => {
  cy.visit('/product/ariel-roll-sleeve-sweatshirt/')
  cy.get('.button-variable-item-L').click()
  cy.get('.button-variable-item-Purple').click()
  cy.get('.button-variable-item-L').click()
  cy.get('.single_add_to_cart_button').click()
});

Cypress.Commands.add('validarProdutoNoCarrinhoComSucesso',() => {
  cy.get('.woocommerce-message').should('be.visible')
    cy.get('.woocommerce-message').should('contain', 'foi adicionado')
});

Cypress.Commands.add('adicionarProdutoNoCarrinho',() => {
  cy.visit('/produtos/')
  cy.get('#content .product-block').eq(1).click()
  cy.get('.button-variable-item-XL').click()
  cy.get('.button-variable-item-Yellow').click()
  cy.get('.single_add_to_cart_button').click()
});

Cypress.Commands.add('cadastrarUsuario',(email) => {
  cy.visit('/minha-conta/')
  cy.get('#reg_email').type(email)
  cy.get('#reg_password').type(body.validUser.password)
  cy.get(':nth-child(4) > .button').click()
  cy.get('.topbar-inner > :nth-child(1) > .list-inline > :nth-child(2)').click()
});

