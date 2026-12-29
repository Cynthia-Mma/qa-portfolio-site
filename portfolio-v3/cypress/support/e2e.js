import 'cypress-axe';

// Fail any test whose page logs a console error. A portfolio for a QA
// engineer should not ship with a noisy console.
// Tests that only use cy.request() load no page, so there is nothing to check.
let consoleErrors = [];
beforeEach(() => { consoleErrors = []; });
Cypress.on('window:before:load', (win) => {
  const original = win.console.error.bind(win.console);
  win.console.error = (...args) => { consoleErrors.push(args.join(' ')); original(...args); };
});
afterEach(() => {
  if (consoleErrors.length) {
    throw new Error(`console.error called ${consoleErrors.length}x: ${consoleErrors.join(' | ')}`);
  }
});

// All page paths, read from the generated sitemap so new pages are tested
// automatically. Returns paths like "/", "/projects/pharmarun".
Cypress.Commands.add('sitePaths', () =>
  cy.request('/sitemap-0.xml').then(({ body }) =>
    [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, '') || '/'),
  ),
);

// Visit with a fixed theme and motion disabled so screenshots/axe are stable.
Cypress.Commands.add('visitThemed', (path, theme = 'dark') => {
  cy.visit(path, {
    onBeforeLoad(win) { win.localStorage.setItem('theme', theme); },
  });
  // Settle the reveal animation so axe measures final colours, not mid-fade.
  cy.document().then((doc) => {
    const style = doc.createElement('style');
    style.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}';
    doc.head.appendChild(style);
    doc.querySelectorAll('.reveal').forEach((el) => el.classList.add('in-view'));
  });
});

// axe: WCAG 2.0/2.1/2.2 A + AA, logging a readable summary before failing.
Cypress.Commands.add('checkA11yWcag', (context = null) => {
  cy.injectAxe();
  cy.checkA11y(context, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } }, (violations) => {
    cy.task('table', violations.map(({ id, impact, help, nodes }) => ({ id, impact, help, nodes: nodes.length })));
  });
});
