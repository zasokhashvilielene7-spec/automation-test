describe('Automation Test Store', () => {
  const loginname = 'daisy_2026';
  const currentPassword = 'Test1234!!!!'
  const newPassword = 'Daisy!777';

  beforeEach(() => {
    cy.storeLogin2(loginname, currentPassword);
  });

  it('Edit account details and verify changes', () => {
    cy.visit('https://automationteststore.com/index.php?rt=account/edit');
    cy.get('#AccountFrm_lastname').clear().type('TestUser');
    cy.get('#AccountFrm').find('button[type="submit"]').should('be.visible').click();

    cy.get('.alert-success').should('contain.text', 'Success');

    cy.visit('https://automationteststore.com/index.php?rt=account/edit');
    cy.get('#AccountFrm_lastname').should('have.value', 'TestUser');
  });
   
  it('Edit existing address', () => {
    cy.visit('https://automationteststore.com/index.php?rt=account/address');
    cy.get('a[title="Edit"]:visible, button[title="Edit"]:visible').first().click();

    cy.get('#AddressFrm_city').clear().type('New York');
    cy.get('#AddressFrm').find('button[type="submit"]').should('be.visible').click();

    cy.get('.alert-success').should('contain.text', 'successfully updated');
  });
  it('Change password', () => {
    cy.visit('https://automationteststore.com/index.php?rt=account/password');
    cy.get('#PasswordFrm_current_password').clear().type(currentPassword);
    cy.get('#PasswordFrm_password').clear().type(newPassword);
    cy.get('#PasswordFrm_confirm').clear().type(newPassword);
    cy.get('#PasswordFrm').find('button[type="submit"]').should('be.visible').click();

    cy.get('.alert-success').should('contain.text', 'Success');
  });
});