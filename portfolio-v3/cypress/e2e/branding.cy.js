// Public-facing branding: no development or version labels anywhere a
// visitor, crawler or link preview can see them.
// Version labels are lower-case ("v" + digit); upper-case V1–V7 are SQL check IDs.
const banned = [/\bportfolio\s+v\d/i, /\bv[34](\.\d)?\b/, /redesign/i, /portfolio-v4/i, /portfolio-v3/i];

describe('Branding', () => {
  it('home title and social metadata use the professional portfolio brand', () => {
    cy.visit('/');
    cy.title().should('eq', 'Cynthia Agwaraonye — Professional Portfolio');
    cy.get('meta[property="og:site_name"]').should('have.attr', 'content', 'Cynthia Agwaraonye — Professional Portfolio');
    cy.get('meta[property="og:title"]').should('have.attr', 'content', 'Cynthia Agwaraonye — Professional Portfolio');
  });

  it('no page exposes banned labels in visible text, title, metadata, links or structured data', () => {
    cy.sitePaths().then((paths) => {
      paths.concat(['/no-such-page']).forEach((path) => {
        cy.request({ url: path, failOnStatusCode: false }).then(({ body }) => {
          const doc = new DOMParser().parseFromString(body, 'text/html');
          doc.querySelectorAll('script:not([type="application/ld+json"]), style').forEach((n) => n.remove());
          const surfaces = [
            doc.title,
            ...[...doc.querySelectorAll('meta[content]')].map((m) => m.getAttribute('content')),
            ...[...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
            ...[...doc.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
            doc.body.textContent,
          ].join('\n');
          banned.forEach((re) => expect(re.test(surfaces), `${path} contains ${re}`).to.eq(false));
        });
      });
    });
  });

  it('canonical, social URL, robots and sitemap use the cynthia-agwaraonye.vercel.app domain', () => {
    const site = 'https://cynthia-agwaraonye.vercel.app';
    cy.request('/').its('body').then((html) => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      expect(doc.querySelector('link[rel="canonical"]').getAttribute('href')).to.eq(`${site}/`);
      expect(doc.querySelector('meta[property="og:url"]').getAttribute('content')).to.eq(`${site}/`);
      expect(doc.querySelector('meta[property="og:image"]').getAttribute('content')).to.eq(`${site}/og.png`);
      expect(JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent).url).to.eq(`${site}/`);
    });
    cy.request('/robots.txt').its('body').should('include', `Sitemap: ${site}/sitemap-index.xml`);
    cy.request('/sitemap-0.xml').its('body').then((xml) => {
      const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
      expect(locs.length).to.be.greaterThan(15);
      locs.forEach((u) => expect(u.startsWith(`${site}/`), u).to.eq(true));
    });
  });

  it('sitemap lists the Mercor Project URL and no version labels', () => {
    cy.request('/sitemap-0.xml').its('body').then((xml) => {
      expect(xml).to.match(/\/projects\/mercor-project\/?<\/loc>/);
      banned.forEach((re) => expect(re.test(xml), `sitemap ${re}`).to.eq(false));
    });
  });

});
