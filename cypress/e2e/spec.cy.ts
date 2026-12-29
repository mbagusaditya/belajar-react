describe('User login', () => {
  it('should allow user to log in with valid credentials', () => {
    cy.visit('http://localhost:5173/dashboard');
    cy.url().should('include', '/login');

    cy.get('input#email')
      .should('be.visible')
      .should('have.attr', 'placeholder', 'hello@example.com')
      .type('hello@example.com')
      .should('have.value', 'hello@example.com');

    cy.get('input#password')
      .should('be.visible')
      .should('have.attr', 'placeholder', '************')
      .type('123456')
      .should('have.value', '123456');

    cy.get('button').contains('Login').click();

    cy.get('nav').should('be.visible');
    cy.get('header').should('be.visible');

    cy.wait(10000);
  });

  it('should not allow user to log in with invalid credentials', () => {
    cy.visit('http://localhost:5173/dashboard');
    cy.url().should('include', '/login');

    cy.get('input#email')
      .should('be.visible')
      .should('have.attr', 'placeholder', 'hello@example.com')
      .type('hello@example.com')
      .should('have.value', 'hello@example.com');

    cy.get('input#password')
      .should('be.visible')
      .should('have.attr', 'placeholder', '************')
      .type('123')
      .should('have.value', '123');

    cy.get('button').contains('Login').click();

    // Sesuaikan dengan pesan error/snackbar dari API Anda (contoh modul: "Wrong Password")
    cy.get('[role="alert"], .MuiAlert-message').should('be.visible');
  });

  it('should render properly on mobile viewport', () => {
    cy.viewport(550, 750);
    cy.visit('http://localhost:5173/dashboard');
    cy.get('input#email').should('be.visible');
  });
});
