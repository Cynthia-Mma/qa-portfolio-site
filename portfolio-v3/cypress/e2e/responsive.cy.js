// No horizontal scrolling on any page at common widths (WCAG 1.4.10 Reflow
// requires 320 CSS px), and the mobile menu works by mouse and keyboard.
const widths = [320, 375, 768, 1024, 1440];

describe('Responsive layout', () => {
  widths.forEach((w) => {
    it(`no page overflows horizontally at ${w}px`, () => {
      cy.viewport(w, 900);
      cy.sitePaths().then((paths) => {
        paths.forEach((path) => {
          cy.visit(path);
          cy.window().then((win) => {
            const overflow = win.document.documentElement.scrollWidth - win.innerWidth;
            expect(overflow, `${path} overflow at ${w}px`).to.be.at.most(0);
          });
        });
      });
    });
  });

  it('mobile menu opens, exposes state, navigates and closes with Escape', () => {
    cy.viewport(375, 812);
    cy.visit('/');
    cy.get('#nav-menu').should('not.be.visible');
    cy.get('#nav-toggle').should('have.attr', 'aria-expanded', 'false').click();
    cy.get('#nav-toggle').should('have.attr', 'aria-expanded', 'true');
    cy.get('#nav-menu').should('be.visible');
    cy.get('body').type('{esc}');
    cy.get('#nav-toggle').should('have.attr', 'aria-expanded', 'false').and('have.focus');
    cy.get('#nav-toggle').click();
    cy.get('#nav-menu a[href="/#contact"]').click();
    cy.get('#nav-toggle').should('have.attr', 'aria-expanded', 'false');
    cy.location('hash').should('eq', '#contact');
  });
});
