// Tier 1: the things a recruiter does in the first 30 seconds.
describe('Smoke: home page', () => {
  beforeEach(() => cy.visit('/'));

  it('introduces Cynthia with name, title and value proposition', () => {
    cy.get('h1').should('have.length', 1).and('contain.text', 'Cynthia Agwaraonye');
    cy.get('.hero .title').invoke('text').then((t) => {
      ['Senior QA Engineer', 'AI/ML Evaluation', 'Data Quality', 'Test Automation', 'Software Quality Engineering'].forEach((h) => expect(t).to.include(h));
    });
    cy.get('.hero .value').invoke('text').should('have.length.greaterThan', 80);
  });

  it('offers a working CV download (real PDF, not a 404)', () => {
    cy.get('.hero a[download]').should('have.attr', 'href').then((href) => {
      cy.request({ url: href, encoding: 'binary' }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.headers['content-type']).to.include('application/pdf');
        expect(res.body.slice(0, 4)).to.eq('%PDF');
      });
    });
  });

  it('states QA experience accurately: 5+ years since April 2021, internship distinguished', () => {
    cy.get('.glance').should('contain.text', '5+ years').and('contain.text', 'since April 2021').and('contain.text', '16-month internship');
    cy.get('#experience').should('contain.text', '4+ years in full-time QA roles');
  });

  it('links to the correct LinkedIn and GitHub profiles', () => {
    cy.get('a[href="https://www.linkedin.com/in/cynthia-agwaraonye-45b649284"]').should('exist');
    cy.get('a[href="https://github.com/Cynthia-Mma"]').should('exist');
    cy.get('a[href^="mailto:agwaraonyecynthia@gmail.com"]').should('exist');
  });

  it('has every required section, each reachable from the nav', () => {
    const ids = ['about', 'engineering', 'skills', 'projects', 'ai-quality', 'evidence', 'accessibility', 'experience', 'contact'];
    ids.forEach((id) => {
      cy.get(`#${id}`).should('exist');
      cy.get(`nav[aria-label="Main"] a[href="/#${id}"]`).should('exist');
    });
  });

  it('nav links scroll to their section', () => {
    cy.get('nav[aria-label="Main"] a[href="/#experience"]').click();
    cy.location('hash').should('eq', '#experience');
    cy.get('#experience').then(($el) => {
      const top = $el[0].getBoundingClientRect().top;
      expect(top).to.be.within(-5, 120);
    });
  });
});
