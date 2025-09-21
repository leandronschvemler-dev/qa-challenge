describe('Buscar productos', () => {
  it('Buscar un producto y validar resultados', () => {
    // Launch browser y  Navegar a la URL
    cy.visit('http://automationexercise.com')

    cy.url().should('eq', 'https://automationexercise.com/')
    cy.get('a[href="/products"]').click()

    // Verificar navegación a la página de productos
    cy.url().should('include', '/products')
    cy.contains('All Products').should('be.visible')

    // Buscar un producto (ejemplo: "Tshirt")
    cy.get('#search_product').type('Tshirt')
    cy.get('#submit_search').click()

    // Verificar que el título de búsqueda aparezca
    cy.contains('Searched Products').should('be.visible')

    // Verificar que los productos relacionados estén visibles
    cy.get('.product-image-wrapper').should('have.length.greaterThan', 0)
  })
})