describe('testes e2e - Tela de login', () => {
  it('Preencher com dados válidos', () => {
    cy.visit('http://localhost:3000/')

    // preencher campo de e-mail com dados reais
    cy.get('#email').click().type('gabriel@email.com')
    // preencher campo de senha com dados reais
    cy.get('#password').click().type('123456')
  })
})