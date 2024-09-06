describe('Home Component', () => {
  beforeEach(() => {
    // Visit the Home page or the URL where the Home component is rendered
    cy.visit('/home'); // Replace '/home' with your actual route if necessary
  });

  it('Renders properly', () => {
    // Check if the Header component is visible
    cy.get('[data-testid=header]').should('be.visible');

    // Check if the "All Users Posts" header is visible and has correct text
    cy.contains('h1', 'All Users Posts').should('be.visible');

    // Check if the Content section exists and has certain styles
    cy.get('[data-testid=content-section]')
.should('exist')
.and('have.css', 'margin')
.should('match', /^24px 16px 0(px)?$/);


  });

  // Add more test cases as needed to cover specific functionalities or interactions.
});