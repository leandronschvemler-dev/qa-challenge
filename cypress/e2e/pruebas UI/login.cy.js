describe('Login de Usuario', () => {
  it('Iniciar sesión con usuario existente', () => {
    cy.visit('https://automationexercise.com/login')
    cy.get('input[data-qa="login-email"]').type('leandro@test.com')
    cy.get('input[data-qa="login-password"]').type('Password123!')
    cy.get('button[data-qa="login-button"]').click()

    // Validar login exitoso
    cy.contains('Logged in as').should('be.visible')
  })
})