describe('Registro de Usuario', () => {
  it('Debe registrar un nuevo usuario exitosamente', () => {
    cy.visit('https://automationexercise.com/')
    cy.get('a[href="/login"]').click() // Ir a Login/Signup
    cy.get('input[data-qa="signup-name"]').type('Leandro e2e')
    cy.get('input[data-qa="signup-email"]').type('leandro@test.e2e.com')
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

  it('Iniciar sesión', () => {
    cy.visit('https://automationexercise.com/login')
    cy.get('input[data-qa="login-email"]').type('leandro@test.e2e.com')
    cy.get('input[data-qa="login-password"]').type('Password123!')
    cy.get('button[data-qa="login-button"]').click()

    // Validar login exitoso
    cy.contains('Logged in as').should('be.visible')
  })

  it('Validar busqueda de productos', () => {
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

  it('Delete usuario existente', () => {
    cy.visit('https://automationexercise.com/login')
    cy.get('input[data-qa="login-email"]').type('leandro@test.e2e.com')
    cy.get('input[data-qa="login-password"]').type('Password123!')
    cy.get('button[data-qa="login-button"]').click()
    // Validar login exitoso
    cy.contains('Logged in as').should('be.visible')
    //Delete Usuario
    cy.get('.shop-menu > .nav > :nth-child(5) > a').click()
    cy.contains('Account Deleted!').should('be.visible')

  })
  
})