describe('Agregar productos al carrito', () => {
  it('Agregar dos productos y validar el carrito', () => {
    // 1. Launch browser y 2. Navigate to URL
    cy.visit('http://automationexercise.com')

    // 3. Verificar que la home page es visible
    cy.url().should('eq', 'https://automationexercise.com/')

    // 4. Click 'Products' button
    cy.get('a[href="/products"]').click()
    cy.url().should('include', '/products')
    cy.contains('All Products').should('be.visible')

    // 5. Primer producto y click en "Add to cart"
 
    cy.get(':nth-child(3) > .product-image-wrapper > .single-products > .productinfo > .btn').contains('Add to cart').click()

    // 6. Click 'Continue Shopping'
    cy.contains('Continue Shopping').click()

    // 7. Segundo producto y click en "Add to cart"

    cy.get(':nth-child(7) > .product-image-wrapper > .single-products > .productinfo > .btn').contains('Add to cart').click()

    // 8. Click 'View Cart'
    cy.contains('View Cart').click()

    // 9. Verificar que ambos productos estén en el carrito
    cy.url().should('include', '/view_cart')
    cy.get('#cart_info_table tbody tr').should('have.length', 2)

    // 10. Verificar precios, cantidades y total
    cy.get('#cart_info_table tbody tr').each(($row) => {
      cy.wrap($row).within(() => {
        cy.get('.cart_price').should('be.visible')
        cy.get('.cart_quantity').should('contain.text', '1') // por defecto 1
        cy.get('.cart_total').should('be.visible')
      })
    })
  })
})