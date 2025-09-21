describe('Registro de Usuario', () => {
  it('Debe registrar un nuevo usuario exitosamente', () => {
    cy.visit('https://automationexercise.com/')
    cy.get('a[href="/login"]').click() // Ir a Login/Signup
    cy.get('input[data-qa="signup-name"]').type('Leandro')
    cy.get('input[data-qa="signup-email"]').type('leandro@test.com')
    cy.get('button[data-qa="signup-button"]').click()

    // Completar información adicional
    cy.get('[data-qa="password"]').type('Password123!')
    
    cy.get('button[data-qa="create-account"]').click()
    cy.get('[data-qa="first_name"]').type('Leandro')
    cy.get('[data-qa="last_name"]').type('Schvemler')
    cy.get('[data-qa="address"]').type('4 de enero')
    cy.get('[data-qa="country"]').select('United States')
    cy.get('[data-qa="state"]').type('California')
    cy.get('[data-qa="city"]').type('Los Angeles')
    cy.get('[data-qa="zipcode"]').type('3000')
    cy.get('[data-qa="mobile_number"]').type('34251234789')

    // Validar que se creó la cuenta
    cy.get('[data-qa="create-account"]').click()
    cy.contains('Account Created!').should('be.visible')
  })
})