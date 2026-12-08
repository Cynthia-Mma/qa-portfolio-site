// Broken-link check: every internal link and asset on every page resolves.
// External profile links are checked for exact URL in smoke.cy.js rather than
// requested here (LinkedIn blocks automated requests with 999).
describe('Links: no broken internal links or assets', () => {
  it('every page in the sitemap returns 200, and so does every internal href/src on it', () => {
    const checked = new Set();
    cy.sitePaths().then((paths) => {
      expect(paths.length, 'pages in sitemap').to.be.greaterThan(15);
      paths.forEach((path) => {
        cy.request(path).its('status').should('eq', 200);
        cy.visit(path);
        cy.get('a[href], link[href], img[src], script[src]').each(($el) => {
          const raw = $el.attr('href') || $el.attr('src');
          if (!raw || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('#')) return;
          const url = new URL(raw, Cypress.config('baseUrl') + path);
          if (url.origin !== new URL(Cypress.config('baseUrl')).origin) return;
          const key = url.pathname;
          if (checked.has(key)) return;
          checked.add(key);
          cy.request({ url: url.pathname, failOnStatusCode: false }).then((res) => {
            expect(res.status, `${key} (linked from ${path})`).to.eq(200);
          });
        });
      });
    });
    cy.then(() => cy.task('log', `Checked ${checked.size} unique internal URLs`));
  });

  it('in-page anchors point at elements that exist', () => {
    cy.sitePaths().then((paths) => {
      paths.forEach((path) => {
        cy.visit(path);
        cy.get('a[href*="#"]').each(($a) => {
          const href = $a.attr('href');
          const [p, hash] = href.split('#');
          if (!hash) return;
          if (p && p !== path && !(p === '/' && path === '/')) {
            cy.request(p || '/').then(({ body }) => expect(body, `#${hash} on ${p}`).to.include(`id="${hash}"`));
          } else {
            cy.get(`[id="${hash}"]`).should('exist');
          }
        });
      });
    });
  });

  it('serves a real 404 page for unknown URLs', () => {
    cy.request({ url: '/no-such-page', failOnStatusCode: false }).its('status').should('eq', 404);
    cy.visit('/no-such-page', { failOnStatusCode: false });
    cy.get('h1').should('contain.text', "doesn't exist");
  });
});
