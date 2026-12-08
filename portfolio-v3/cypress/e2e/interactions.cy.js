describe('Interactions', () => {
  it('project filter exposes state and hides non-matching cards from everyone', () => {
    cy.visitThemed('/');
    cy.get('[data-filter-group="projects"] button').first().should('have.attr', 'aria-pressed', 'true');
    cy.get('[data-filter-item="projects"]').its('length').then((total) => {
      cy.contains('[data-filter-group="projects"] button', 'Healthcare').click().should('have.attr', 'aria-pressed', 'true');
      cy.get('[data-filter-item="projects"]:visible').each(($c) => expect($c.attr('data-tags')).to.eq('Healthcare'));
      cy.get('[data-filter-item="projects"][hidden]').should('have.length.greaterThan', 0);
      cy.get('[data-filter-status="projects"]').should('contain.text', `of ${total}`);
      cy.contains('[data-filter-group="projects"] button', 'All').click();
      cy.get('[data-filter-item="projects"]:visible').should('have.length', total);
    });
  });

  it('defect filter shows only the selected severity', () => {
    cy.visitThemed('/');
    cy.contains('[data-filter-group="defects"] button', 'Major').click();
    cy.get('[data-filter-item="defects"]:visible').should('have.length', 1).and('contain.text', 'Major');
  });

  it('theme toggle switches theme, exposes state and persists across reloads', () => {
    cy.visitThemed('/', 'dark');
    cy.get('#theme-toggle').should('have.attr', 'aria-pressed', 'true').click();
    cy.get('html').should('have.attr', 'data-theme', 'light');
    cy.get('#theme-toggle').should('have.attr', 'aria-pressed', 'false');
    cy.reload();
    cy.get('html').should('have.attr', 'data-theme', 'light');
  });

  it('falls back to the system colour scheme when no choice is stored', () => {
    cy.visit('/', {
      onBeforeLoad(win) {
        win.localStorage.removeItem('theme');
        cy.stub(win, 'matchMedia').callsFake((q) => ({ matches: q.includes('light'), media: q, addEventListener() {}, removeEventListener() {} }));
      },
    });
    cy.get('html').should('have.attr', 'data-theme', 'light');
  });

  it('case study pages render every core section with a working table of contents', () => {
    cy.visit('/projects/kare-healthcare-marketplace');
    ['overview', 'role', 'objectives', 'scope', 'method', 'scenarios', 'tools', 'defects', 'investigation', 'evidence', 'outcomes'].forEach((id) => {
      cy.get(`h2#${id}`).should('exist');
      cy.get(`.toc a[href="#${id}"]`).should('exist');
    });
    cy.get('.bars .bar').should('have.length', 3);
  });
});
