describe('Login functionality', () => {
    it('Logs in with valid credentials', () => {
      cy.visit('/'); // Assuming the login component is at the root path '/'
      
      // Enter valid email and password
      cy.get('[data-testid=email-input]').type('a3328307@gmail.com');
      cy.get('[data-testid=password-input]').type('akash');
  
      // Click the login button
      cy.get('form').submit();
  
      // Ensure the user is redirected to the '/home' route after successful login
      cy.url().should('include', '/home');
    });
  
    it('Displays error for invalid credentials', () => {
      cy.visit('/'); // Assuming the login component is at the root path '/'
  
      // Enter invalid email and password
      cy.get('[data-testid=email-input]').type('invalid@example.com');
      cy.get('[data-testid=password-input]').type('invalid');
  
      // Click the login button
      cy.get('form').submit();
  
      // Ensure the user stays on the same page after unsuccessful login
      cy.url().should('not.include', '/home');
  
      // Ensure error message is displayed
      cy.contains('Invalid credentials').should('exist');
    });
  });