describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://front.serverest.dev/')
    cy.get('[data-testid="email"]').type('araujofelipe@gmail.com')
    cy.get('[data-testid="senha"]').type('12345')
    cy.get('[data-testid="entrar"]').click()
    cy.get('h1').contains('Bem Vindo Luiz Felipe')
    cy.get('[data-testid="cadastrar-produtos"]').click()
    cy.get('[data-testid="nome"]').type('Skate1')
    cy.get('[data-testid="preco"]').type('1.0')
    cy.get('[data-testid="descricao"]').type('Skate')
    cy.get('[data-testid="quantity"]').type('1')
    cy.get('[data-testid="cadastarProdutos"]').click()
  })

  it.only('Scenario 2', () => {
    cy.login('araujofelipe@gmail.com', '12345')
    cy.visit('https://front.serverest.dev/admin/home')
    cy.productRegister('Skate2', 1.00, 'Skate P', 2)
    cy.get('[data-testid="listar-produtos"]').click()
    cy.get('tbody').click({force:true})
    cy.get('tr').each(($row) => {
      if($row.find('td').eq(0).text() == 'Skate2.0'){
        $row.find('td').eq(5).children('div').children('.btn-danger').click()
      }
    })
  })
})
