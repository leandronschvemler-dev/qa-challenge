describe('Pruebas de API - Echo Server', () => {
  
  context('Endpoint /qa/test1', () => {
    it('Validar status 200 y tiempo de respuesta < 3s', () => {
      cy.request({
        method: 'GET',
        url: 'https://echo-serv.tbxnet.com/v1/qa/test1',
      }).then((response) => {
        // Status Code esperado
        expect(response.status).to.eq(200)

        // Tiempo de respuesta < 3000 ms
        expect(response.duration).to.be.lessThan(3000)
      })
    })
  })

  context('Endpoint /qa/test1', () => {
  it('Validar status, headers y estructura del body', () => {
    cy.request('https://echo-serv.tbxnet.com/v1/qa/test1').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.duration).to.be.lessThan(3000)

      // Headers
      expect(response.headers).to.have.property('content-type')
      expect(response.headers['content-type']).to.include('application/json')

      // Body real
      expect(response.body).to.have.property('ok')
      expect(response.body.ok).to.be.true

      expect(response.body).to.have.property('date')

      // Si hay data como array
      if (response.body.data) {
        expect(response.body.data).to.be.an('array')
      }
    })
  })
})

  context('Endpoint /qa/test2', () => {
    it('Validar status 500 y registrarlo como hallazgo', () => {
      cy.request({
        method: 'GET',
        url: 'https://echo-serv.tbxnet.com/v1/qa/test2',
        failOnStatusCode: false, // 👈 Para capturar error sin que Cypress falle
      }).then((response) => {
        // Validar que devuelve error
        expect(response.status).to.eq(500)

        // Validar que el tiempo de respuesta < 3s (aunque sea error)
        expect(response.duration).to.be.lessThan(3000)

        // Log opcional para documentación
        cy.log('Body del error:', JSON.stringify(response.body))
      })
    })
  })

})
