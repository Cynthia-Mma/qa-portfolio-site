// QA deliverables shown on the site. `kind` is shown as a provenance badge so
// a reader always knows what they are looking at:
//   exec     — executable; runs against this website and its results are real
//   sample   — sanitized sample written in my working format; no client data
//   template — reusable template
export const evidence = [
  {
    slug: "test-plan",
    title: "Test strategy & release test plan",
    kind: "template",
    covers: ["Test strategy", "Test plan"],
    summary: "Risk-based strategy and release test plan for a multi-role marketplace: scope, risk matrix, tiers, entry/exit criteria and reporting.",
  },
  {
    slug: "test-cases",
    title: "Functional test cases",
    kind: "sample",
    covers: ["Functional test cases"],
    summary: "Order-to-delivery and role-permission test cases with preconditions, steps, data and expected results.",
    download: { href: "/evidence/files/functional-test-cases.csv", label: "CSV" },
  },
  {
    slug: "bdd-scenarios",
    title: "BDD / Gherkin scenarios",
    kind: "sample",
    covers: ["BDD/Gherkin"],
    summary: "Access-control and payment scenarios written as executable specifications, including negative paths.",
    download: { href: "/evidence/files/access-and-payments.feature", label: ".feature" },
  },
  {
    slug: "api-collection",
    title: "Postman collection + Newman in CI",
    kind: "exec",
    covers: ["API test collections", "CI/CD"],
    summary: "A real collection that tests this site's pages, headers and downloads. Runs with Newman in GitHub Actions on every push.",
    download: { href: "/evidence/files/portfolio-smoke.postman_collection.json", label: "Collection JSON" },
  },
  {
    slug: "cypress",
    title: "Cypress automation suite",
    kind: "exec",
    covers: ["Cypress automation", "Accessibility automation"],
    summary: "End-to-end, responsive and accessibility (axe) tests for this portfolio, structured the way I structure product suites.",
  },
  {
    slug: "bug-report",
    title: "Jira-style bug report",
    kind: "sample",
    covers: ["Bug reports"],
    summary: "A real Major defect from a healthcare engagement, rewritten with identifiers removed: title format, repro, evidence, impact.",
  },
  {
    slug: "performance-plan",
    title: "JMeter performance test plan",
    kind: "template",
    covers: ["JMeter performance plan"],
    summary: "Workload model, thresholds and a runnable .jmx plan. No result numbers are published: run it and generate the dashboard yourself.",
    download: { href: "/evidence/files/portfolio-load-test.jmx", label: ".jmx" },
  },
  {
    slug: "sql-validation",
    title: "SQL data validation",
    kind: "exec",
    covers: ["SQL validation"],
    summary: "PostgreSQL checks for order/payment reconciliation, orphaned records and role integrity. Executed against a seeded sample schema.",
    download: { href: "/evidence/files/sql-validation.sql", label: ".sql" },
  },
  {
    slug: "experiment-audit",
    title: "Experiment analysis audit notebook",
    kind: "exec",
    covers: ["ML experimentation", "Data quality"],
    summary: "Executed pandas/NumPy notebook on synthetic data: duplicate events, SRM, cluster bootstrap and CUPED, ending in a go / no-go.",
    download: { href: "/evidence/files/experiment-audit-sample.ipynb", label: ".ipynb" },
  },
  {
    slug: "ai-rubric",
    title: "AI evaluation rubric",
    kind: "template",
    covers: ["AI evaluation"],
    summary: "Seven-dimension rubric for AI-generated QA artefacts, with score anchors and a failure taxonomy.",
  },
  {
    slug: "release-qa-report",
    title: "Regression test report: this site",
    kind: "exec",
    covers: ["Regression test report"],
    summary: "Results of the release test run for this version of the portfolio: functional, links, responsive, accessibility, performance.",
    page: "/release-qa-report",
  },
];

export const kindLabel = {
  exec: "Executed · real results",
  sample: "Sanitized sample",
  template: "Template",
};
