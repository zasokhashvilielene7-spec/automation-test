describe('Register',()  => {
    it('Register user', () => {
        cy.fixture('users').then((users) => {
            const user = users.validuser;
            const email = `testuser_${Date.now()}@example.com`;
            cy.registerUser(user, email);
            cy.contains('Account Created!').should('be.visible');
        });
    });
});