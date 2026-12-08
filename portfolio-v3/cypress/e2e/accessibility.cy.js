// Automated WCAG 2.2 A/AA checks (axe-core) on every page, in both themes, at
// desktop and mobile widths, plus scripted keyboard checks. Automated tools
// catch only part of WCAG; manual screen-reader passes are documented
// separately in the accessibility audit.
describe('Accessibility', () => {
  const combos = [
    ['dark', 1280, 800],
    ['light', 1280, 800],
    ['dark', 375, 812],
    ['light', 375, 812],
  ];

  combos.forEach(([theme, w, h]) => {
    it(`every page has zero axe WCAG A/AA violations (${theme}, ${w}px)`, () => {
      cy.viewport(w, h);
      cy.sitePaths().then((paths) => {
        paths.forEach((path) => {
          cy.visitThemed(path, theme);
          cy.checkA11yWcag();
        });
      });
    });
  });

  it('the skip link is the first focusable element and moves focus to <main>', () => {
    cy.visit('/');
    cy.document().then((doc) => {
      const first = doc.querySelector('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
      expect(first.className).to.eq('skip-link');
    });
    cy.get('.skip-link').focus().should('be.visible').and('contain.text', 'Skip to main content');
    cy.get('.skip-link').then(($a) => expect($a[0].getBoundingClientRect().top).to.be.at.least(0));
    cy.get('.skip-link').click();
    cy.focused().should('have.attr', 'id', 'main');
  });

  it('every focusable element shows a visible focus indicator', () => {
    cy.visit('/');
    cy.get('a[href], button').filter(':visible').each(($el) => {
      cy.wrap($el).focus();
      cy.focused().then(($f) => {
        const s = getComputedStyle($f[0]);
        expect(s.outlineStyle, `${$f[0].outerHTML.slice(0, 60)}`).not.to.eq('none');
        expect(parseFloat(s.outlineWidth)).to.be.at.least(2);
      });
    });
  });

  it('headings never skip a level', () => {
    cy.sitePaths().then((paths) => {
      paths.forEach((path) => {
        cy.visit(path);
        cy.document().then((doc) => {
          const levels = [...doc.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => +h.tagName[1]);
          expect(levels[0], `${path} starts with h1`).to.eq(1);
          levels.forEach((l, i) => { if (i) expect(l - levels[i - 1], `${path} heading ${i}`).to.be.at.most(1); });
        });
      });
    });
  });

  it('interactive targets are at least 24x24 CSS px (WCAG 2.5.8)', () => {
    cy.viewport(375, 812);
    cy.visit('/');
    cy.get('#nav-toggle').click();
    cy.get('button, .btn, .nav-link').filter(':visible').each(($el) => {
      const r = $el[0].getBoundingClientRect();
      expect(r.height, $el.text()).to.be.at.least(24);
      expect(r.width, $el.text()).to.be.at.least(24);
    });
  });
});
