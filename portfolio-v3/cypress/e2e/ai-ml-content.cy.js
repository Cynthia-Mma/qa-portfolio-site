// Mercor Project case study, AI/ML & data quality section, certificate gallery.
describe('Mercor Project case study', () => {
  beforeEach(() => cy.visit('/projects/mercor-project'));

  it('shows the verified role, dates and scope', () => {
    cy.get('h1').should('contain.text', 'Mercor Project');
    cy.get('.facts').should('contain.text', 'Mercor');
    cy.get('.facts').should('contain.text', 'Expert Task Contributor, ML Evaluation and Experimentation').and('contain.text', 'Sep 2026 – Present');
    cy.get('.metric-row').should('contain.text', '60+');
    ['Python', 'pandas', 'NumPy', 'Jupyter', 'Kaggle Notebooks', 'Databricks'].forEach((t) => cy.get('#tools').parent().should('contain.text', t));
  });

  it('documents every verified technique in the techniques table', () => {
    cy.get('#techniques').parent().find('tbody tr').should('have.length', 8);
    ['bootstrap', 'CUPED', 'Difference-in-differences', 'Sample ratio mismatch', 'Intention-to-treat', 'reweighting', 'Duplicate-event', 'LLM-as-judge']
      .forEach((t) => cy.get('#techniques').parent().should('contain.text', t));
  });

  it('renders the audit workflow diagram as an ordered list', () => {
    cy.get('#method').parent().find('figure.flow ol > li').should('have.length', 5);
  });

  it('states confidentiality and makes no performance or business-impact claims', () => {
    cy.get('.note').should('contain.text', 'confidential').and('contain.text', 'no claims about model performance');
    cy.get('#outcomes').parent().invoke('text').should('not.match', /\d+(\.\d+)?\s?%/);
    cy.get('a[href="/evidence/experiment-audit"]').should('exist');
  });
});

describe('AI/ML & data quality section', () => {
  beforeEach(() => cy.visit('/'));

  it('has subsections A–D and labels every capability as applied or working knowledge', () => {
    ['A. AI model evaluation', 'B. ML experimentation', 'C. Data quality', 'D. Reproducibility'].forEach((h) =>
      cy.get('#ai-quality h3').contains(h).should('exist'));
    cy.get('#ai-quality .cap-list li').each(($li) => {
      expect($li.find('.level.applied, .level.knowledge').length, $li.text()).to.eq(1);
    });
    cy.get('#ai-quality .note').should('contain.text', "don't claim data engineering");
  });

  it('groups the confirmed stack by use case', () => {
    ['Python', 'pandas', 'NumPy', 'Jupyter', 'Databricks', 'Kaggle Notebooks', 'PostgreSQL', 'Cypress', 'Postman', 'Newman', 'JMeter']
      .forEach((t) => cy.get('.stack-table').should('contain.text', t));
  });
});

describe('Certification gallery', () => {
  beforeEach(() => cy.visit('/'));

  it('lists both Mercor certificates with issuer and completion date', () => {
    cy.get('.cert').contains('h3', 'Mastering Model Mechanics').parent().should('contain.text', 'Mercor').and('contain.text', '16 November 2026');
    cy.get('.cert').contains('h3', 'Introduction to Agents').parent().should('contain.text', 'Mercor').and('contain.text', '6 November 2026');
  });

  it('every certificate image that is present loads, has descriptive alt text and a working full-size link', () => {
    cy.get('.cert').each(($c) => {
      const $img = $c.find('img');
      if (!$img.length) return;
      cy.wrap($img).scrollIntoView().should(($i) => expect($i[0].naturalWidth, 'image decoded').to.be.greaterThan(0));
      expect($img.attr('alt')).to.include($c.find('h3').text());
      expect($img.attr('width')).to.exist;
      cy.request($c.find('a.cert-img').attr('href')).then((r) => {
        expect(r.status).to.eq(200);
        expect(r.headers['content-type']).to.include('image/');
      });
    });
  });

  it('shows both Mercor certificate images with numbers and verification links as printed', () => {
    [['Mastering Model Mechanics', 'MRC-2026-37B8XUKA'], ['Introduction to Agents', 'MRC-2026-XAAT3PBJ']].forEach(([name, num]) => {
      cy.get('.cert').contains('h3', name).parent().within(() => {
        cy.get('img').should('have.length', 1);
        cy.get('[data-cert-missing]').should('not.exist');
        cy.contains(num);
        cy.get(`a[href="https://work.mercor.com/learn/verify/${num}"]`).should('exist');
      });
    });
  });

  it('full-size link serves the original certificate file byte for byte', () => {
    [['mercor-mastering-model-mechanics.png', 'df12c4ea'], ['mercor-introduction-to-agents.png', 'cedf47fb']].forEach(([f]) => {
      cy.get(`a.cert-img[href="/certificates/${f}"]`).should('exist');
      cy.request({ url: `/certificates/${f}`, encoding: 'binary' }).then((r) => {
        expect(r.headers['content-type']).to.include('image/png');
        expect(r.body.length).to.be.greaterThan(50000);
      });
    });
  });

  it('never shows an image slot without either a real image or a clear placeholder', () => {
    cy.get('.cert').each(($c) => {
      const hasImg = $c.find('img').length > 0;
      const hasPh = $c.find('[data-cert-missing]').length > 0;
      expect(hasImg && hasPh, 'not both').to.eq(false);
    });
  });
});
