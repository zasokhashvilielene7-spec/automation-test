describe('Test case 2: Login User', () => {
  it('logs in with valid credentials', () => {
    cy.fixture('users').then((data) => {
        cy.login(data.loginUser.email, data.loginUser.password);
        cy.contains('Logged in as ' + data.loginUser.name).should('be.visible');
    })
  })
});
