import body from "../fixtures/massaLogin.json"

describe('Login EBAC', () => {

  const email = `teste_${Math.floor(Math.random() * 9999)}@gmail.com`;

  beforeEach(() => {
    cy.cadastrarUsuario(email)
  })

  it('Login válido', () => {
    cy.visit('/minha-conta/')
    cy.get('#username').type(email)
    cy.get('#password').type(body.validUser.password)
    cy.get('.woocommerce-form > .button').click()

    cy.get('.woocommerce-MyAccount-content > :nth-child(2)').should('be.visible')
  })

})



