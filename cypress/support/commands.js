Cypress.Commands.add('registerUser', (user, email = user.email) => {
  cy.visit('https://automationexercise.com');
  cy.contains('Signup / Login').click();

  cy.get('[data-qa="signup-name"]').type(user.name);
  cy.get('[data-qa="signup-email"]').type(email);
  cy.get('[data-qa="signup-button"]').click();

  if (user.title === 'Mr') {
    cy.get('#id_gender1').check();
  } else {
    cy.get('#id_gender2').check();
  }

  cy.get('[data-qa="password"]').type(user.password);
  cy.get('[data-qa="days"]').select(user.birthday);
  cy.get('[data-qa="months"]').select(user.birthmonth);
  cy.get('[data-qa="years"]').select(user.birthyear);

  cy.get('[data-qa="first_name"]').type(user.firstname);
  cy.get('[data-qa="last_name"]').type(user.lastname);
  cy.get('[data-qa="company"]').type(user.company);
  cy.get('[data-qa="address"]').type(user.address1);
  cy.get('[data-qa="address2"]').type(user.address2);
  cy.get('[data-qa="country"]').select(user.country);
  cy.get('[data-qa="state"]').type(user.state);
  cy.get('[data-qa="city"]').type(user.city);
  cy.get('[data-qa="zipcode"]').type(user.zipcode);
  cy.get('[data-qa="mobile_number"]').type(user.mobileNumber);

  cy.get('[data-qa="create-account"]').click();
});

Cypress.Commands.add('login', (email, password) => {
  cy.visit('https://automationexercise.com');
  cy.contains('Signup / Login').click();

  cy.get('[data-qa="login-email"]').type(email);
  cy.get('[data-qa="login-password"]').type(password);
  cy.get('[data-qa="login-button"]').click();
});