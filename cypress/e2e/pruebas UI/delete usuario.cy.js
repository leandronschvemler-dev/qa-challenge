describe('Delete de Usuario', () => {
  it('Delete usuario existente', () => {
    cy.visit('https://automationexercise.com/login')
    cy.get('input[data-qa="login-email"]').type('leandro@test.com')
    cy.get('input[data-qa="login-password"]').type('Password123!')
    cy.get('button[data-qa="login-button"]').click()
    // Validar login exitoso
    cy.contains('Logged in as').should('be.visible')
    //Delete Usuario
    cy.get('.shop-menu > .nav > :nth-child(5) > a').click()
    cy.contains('Account Deleted!').should('be.visible')

  })
})