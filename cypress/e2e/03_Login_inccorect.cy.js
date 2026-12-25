describe('Test Case 3: Login Incorrect', () => {
  it('logs in with invalid credentials', () => {
    cy.fixture('users').then((data) => {
        cy.login(data.invalidLoginUser.email, data.invalidLoginUser.password);
        cy.contains('Your email or password is incorrect!').should('be.visible');
    });
    });
});