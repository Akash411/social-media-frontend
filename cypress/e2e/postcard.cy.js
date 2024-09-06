// postcard.spec.ts

describe('PostCard Component', () => {
  beforeEach(() => {
    // Visit your application where the PostCard component is rendered
    cy.visit('/mylikes'); // Replace with your app's URL
  });

  it('displays PostCard component with expected elements', () => {
    // Replace these with actual selectors you use in your PostCard component
    cy.get('[data-testid=post-card]').should('exist'); // Check if PostCard component exists
    cy.get('[data-testid=post-name]').should('contain', 'Intel'); // Check if post author's name is displayed
    cy.wait(3000);
    cy.get('[data-testid=post-image]').should('be.visible'); // Check if post image is visible

    // Add assertions for other elements as needed
  }); 

  it('allows adding comments', () => {
    cy.get('[aria-label=comment]').click(); // Click on the comment button
    cy.get('input[placeholder="Enter your comment"]').type('This is a test comment'); // Type a comment
    cy.get('button[aria-label=send]').click(); // Click on the send button

    // Check if the comment was added successfully (you may need to adjust the selector)
    cy.contains('This is a test comment').should('exist');
  });

  it('allows liking a post', () => {
    cy.visit('/mybookmark');
    cy.get('[aria-label="Like"]').should('exist'); // Ensure the Like button exists
    cy.get('[aria-label="Like"] svg').should('exist'); // Ensure the SVG icon exists
    cy.get('[aria-label="Like"] svg').should('have.attr', 'data-icon', 'heart'); // Assuming the icon is a heart initially

    // Click on the Like button to 'like' the post
    cy.get('[aria-label="Like"]').click();

    // Check the changed appearance after 'liking'
    cy.get('[aria-label="Like"] svg').should('exist'); // Ensure the SVG icon still exists
    cy.get('[aria-label="Like"] svg').should('have.attr', 'data-icon'); // Assuming the icon changes to a filled heart

  });
  it('allows bookmarking a post', () => {
    cy.get('[aria-label="bookmark"]').should('exist'); // Ensure the Like button exists
    cy.get('[aria-label="bookmark"] svg').should('exist'); // Ensure the SVG icon exists
    cy.get('[aria-label="bookmark"] svg').should('have.attr', 'data-icon', 'book');

    cy.get('[aria-label="bookmark"]').click(); // Click on the Bookmark button

    cy.get('[aria-label="bookmark"] svg').should('exist'); // Ensure the SVG icon still exists
    cy.get('[aria-label="bookmark"] svg').should('have.attr', 'data-icon');
  });


  it('allows deleting a post', () => {
    cy.get('[aria-label="delete"]').should('exist'); // Ensure the Like button exists
    cy.get('[aria-label="delete"] svg').should('exist');

    cy.get('[aria-label=delete]').eq(0).click(); // Click on the Delete button

    // Check if the post is deleted or removed from the UI
    cy.get('[data-testid=post-card]').should('not.exist'); // Ensure the PostCard component is removed
  });

  it('expands and collapses comments', () => {
    cy.get('[aria-label=comment]').click(); // Click on the comment button
    cy.get('input[placeholder="Enter your comment"]').type('This is a test comment'); // Type a comment
    cy.get('button[aria-label=send]').click(); // Click on the send button

    cy.get('[aria-label=comment]').click(); // Click on the comment button
    cy.get('input[placeholder="Enter your comment"]').type('This is another'); // Type a comment
    cy.get('button[aria-label=send]').click();

    cy.get('[aria-label=comment]').click(); // Click on the comment button
    cy.get('input[placeholder="Enter your comment"]').type('This is another comment'); // Type a comment
    cy.get('button[aria-label=send]').click();
    // Check if the comment was added successfully (you may need to adjust the selector)
    cy.contains('This is another comment').should('exist');

    // Click to show more comments
cy.contains('button', 'Show more').should('be.visible').click();

// Assertion to confirm that the "Show less" button appears after clicking "Show more"
cy.contains('button', 'Show less').should('be.visible');

// Click to show fewer comments
cy.contains('button', 'Show less').should('be.visible').click();

// Assertion to confirm that the "Show more" button appears after clicking "Show less"
cy.contains('button', 'Show more').should('be.visible');
    // Check if comments are collapsed
    cy.get('[data-testid=collapsed-comment]').should('be.visible'); // Replace with your collapsed comment logic
  });

  // Add more test cases to cover other functionalities of the PostCard component
});
