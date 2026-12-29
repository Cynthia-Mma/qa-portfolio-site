// Case studies. Sources: Cynthia's CV and the previous portfolio version.
// Optional sections (scenarios, defects, investigation…) are only rendered
// when present. Leave a section out rather than inventing content for it.

export const projects = [
  {
    slug: "kare-healthcare-marketplace",
    title: "Kare: Healthcare Marketplace Pre-launch Validation",
    short: "Kare: Healthcare Marketplace",
    org: "Kare, via The Bug Detective Limited",
    role: "Senior QA Engineer (Contract)",
    dates: "Jun – Jul 2026",
    domain: "Healthcare",
    focus: ["API", "Security", "Release readiness"],
    summary:
      "Four-week deep validation across the patient, pharmacy, provider and admin surfaces of a healthcare marketplace, ending in a formal recommendation against production launch.",
    stack: ["Postman", "Newman", "Cypress", "SQL", "GitHub Actions", "Chrome DevTools"],
    diagram: {
      title: "Four-layer validation of every write endpoint",
      caption: "Each write endpoint went through all four layers; every failed check became its own defect row.",
      steps: [
        ["1. Field validation", "Type, format and enum for every field"],
        ["2. Cross-tenant & role abuse", "Wrong role, wrong owner, forged token"],
        ["3. State-machine violations", "Illegal or skipped transitions"],
        ["4. Injection payloads", "XSS, SQLi and SSRF inputs"],
        ["Release decision", "Severity-ranked defects, then go / no-go"],
      ],
    },
    metrics: [
      ["782", "test cases executed"],
      ["199", "confirmed defects"],
      ["65", "critical"],
      ["4", "milestones covered"],
    ],
    severity: { Critical: 65, Major: 94, Minor: 40 },
    context:
      "A healthcare marketplace connecting patients with pharmacies and care providers: provider onboarding with admin approval, appointment slots and booking, consultation messaging, a medication catalogue and card payments through a payment gateway. The client was on a tight go-live timeline. No automated regression existed, module coverage was uneven, and earlier QA had focused on happy-path clicks. The founder needed a defensible release / no-release decision backed by evidence.",
    responsibilities: [
      "Owned end-to-end QA across the patient, pharmacy, provider and admin modules.",
      "Designed and executed functional, API, integration, security and regression testing per milestone.",
      "Built CI-ready Newman regression suites for each milestone.",
      "Authored the stakeholder release-readiness report and recommendation.",
    ],
    objectives: [
      "Give the founder an evidence-based release / no-release decision.",
      "Reach the write paths that happy-path testing had never exercised.",
      "Leave behind automated API regression the team could adopt in CI.",
    ],
    scope: [
      "Authentication and session tokens",
      "Role permissions across four user types",
      "Provider registration and admin approval",
      "Appointment slots, booking and status changes",
      "Payment initialization and verification",
      "Consultation messaging and attachments",
      "Medication catalogue and prescription rules",
      "Public provider search",
    ],
    methodology: [
      "Newman regression collections per milestone: 208 requests and 554 assertions in Milestone 3 alone, structured for CI adoption.",
      "A four-layer deep-validation pass on every write endpoint: (1) field-by-field type, format and enum validation; (2) cross-tenant and cross-role abuse; (3) state-machine violations; (4) XSS, SQLi and SSRF payload injection.",
      "Every field-level defect filed as its own bug row, with titles written so triage could happen without opening each ticket.",
    ],
    scenarios: [
      "Forged JWT with the signature algorithm set to none and modified role claims",
      "Malformed bearer token on state-changing endpoints",
      "Provider writing to another provider's calendar via the path ID",
      "Identical booking requests submitted repeatedly",
      "Alias field names on slot creation that still return success",
      "Enum case variants on medication type (prescription vs OTC)",
      "Internal and metadata URLs supplied as attachment URLs",
      "Script payload in a provider name carried through admin approval to public search",
      "Fields returned by unauthenticated public endpoints",
    ],
    defectsFromFindings: true,
    investigation: [
      "Payment failure: compared the UI's network requests against the API contract and found the CTA called verification without ever initializing a gateway transaction.",
      "Authentication: crafted tokens with an alg=none header and attacker-set role claims; the endpoint returned 200 and changed the appointment status, proving the signature was never verified.",
      "Data exposure: inspected raw response bodies rather than rendered UI, which is where the serialized password-hash field surfaced.",
    ],
    evidence: [
      { label: "Newman regression suites", note: "208 requests / 554 assertions in Milestone 3. Client-owned, not published." },
      { label: "Release-readiness report", note: "Word report plus HTML dashboard with SVG charts. Client-confidential." },
      { label: "Sanitized bug report example", href: "/evidence/bug-report/", note: "A real defect from this engagement, rewritten with identifiers removed." },
    ],
    outcomes: [
      "199 confirmed defects across 782 test cases: 65 critical, 94 major, 40 minor.",
      "Security blockers surfaced before launch: JWT authentication bypass, IDOR, SSRF, stored XSS, SQLi exposure and sensitive data leakage.",
      "The client accepted the recommendation to hold the launch until critical blockers were resolved.",
    ],
    confidentiality:
      "Defect write-ups on this site keep the defect class, impact and investigation approach but omit internal hostnames, private routes and payloads.",
  },
  {
    slug: "pharmarun",
    title: "PharmaRun: Pharmaceutical Logistics Platform QA",
    short: "PharmaRun",
    org: "PharmaRun",
    role: "Quality Assurance Engineer",
    dates: "Mar 2024 – Present",
    domain: "Healthcare",
    focus: ["Automation", "API", "Performance"],
    summary:
      "End-to-end QA ownership for an \"Uber for pharmaceuticals\" platform: four portals, mobile apps and the APIs behind them.",
    stack: ["Cypress", "Postman", "Newman", "JMeter", "Jira", "Chrome DevTools"],
    diagram: {
      title: "Tiered regression as a release gate",
      caption: "How the three regression tiers gate code from pull request to release.",
      steps: [
        ["Pull request / deployment", "Tier 1 Newman checks run automatically"],
        ["Quality gate", "Tier 1 must pass to merge or deploy; HTML report per module"],
        ["Nightly & pre-production", "Tier 2: broader module suites"],
        ["Financial workflows", "Tier 3: payments and transactions, reported on their own"],
        ["Release review", "Reports and open defects reviewed; release validated"],
      ],
    },
    metrics: [
      ["40%", "less manual regression effort"],
      ["4", "user portals"],
      ["3", "regression tiers"],
      ["20+", "Cypress workflows"],
    ],
    context:
      "PharmaRun connects customers, pharmacies and logistics riders, with an admin portal over all three and mobile applications for the field. Orders, payments, pharmacy inventory operations and third-party integrations all have to agree with each other. Before automation, regression was run by hand before every release and cycle time was the bottleneck; payments and pharmacy operations lacked consistent API coverage.",
    responsibilities: [
      "Own QA across pharmacy, admin, customer and logistics portals and mobile applications: functional, API, integration, regression and release validation.",
      "Design and maintain the API regression strategy and its CI integration.",
      "Automate critical UI workflows in Cypress.",
      "Run JMeter performance and load tests ahead of production releases.",
      "Investigate frontend and backend defects to root cause and produce reproducible bug reports.",
    ],
    objectives: [
      "Cut the manual regression effort that gated each release.",
      "Give payment and pharmacy-operations APIs consistent, automated coverage.",
      "Make release quality visible to stakeholders per deployment.",
    ],
    scope: [
      "Customer, pharmacy, logistics and admin portals",
      "Mobile applications",
      "Authentication",
      "Orders",
      "Payments and financial workflows",
      "Pharmacy management",
      "Third-party integrations",
    ],
    methodology: [
      "Three-tier, risk-based API regression aligned to execution frequency and business risk: fast PR/deployment checks; broader nightly and pre-production suites; a dedicated tier for high-risk financial workflows.",
      "Postman/Newman integrated into the CI/CD pipeline as a deployment quality gate, generating module-level HTML reports per PR or deployment for release review.",
      "Cypress UI automation for 20+ critical workflows across customer and pharmacy roles.",
      "JMeter load tests against the portal and APIs to validate response times, throughput and stability.",
    ],
    investigation: [
      "Defects are root-caused with Chrome DevTools, network traces, API responses, browser storage and backend logs, so reports distinguish frontend from backend faults and arrive reproducible.",
    ],
    evidence: [
      { label: "Example: tiered Newman pipeline", href: "/evidence/api-collection/", note: "Public, runnable illustration of the CI pattern against this site." },
      { label: "Example: Cypress suite", href: "/evidence/cypress/", note: "The same structure applied to this portfolio." },
      { label: "Internal suites and reports", note: "Company-owned, not published." },
    ],
    outcomes: [
      "Manual regression effort reduced by 40% across multiple portals.",
      "Payment-flow defects caught before release rather than in production.",
      "Load-testing findings fed back into engineering priorities before releases.",
    ],
  },
  {
    slug: "mercor-project",
    title: "Mercor Project: ML Evaluation and Experimentation Audits",
    short: "Mercor Project",
    org: "Mercor",
    role: "Expert Task Contributor, ML Evaluation and Experimentation",
    dates: "Sep 2026 – Present",
    domain: "AI/ML Evaluation",
    focus: ["ML evaluation", "Statistics", "Data quality"],
    summary:
      "Expert-level ML evaluation tasks in the Recursive Self-Improvement domain (ML/RL research engineering): auditing flawed evaluation notebooks, correcting the analysis and making the go / no-go call.",
    stack: ["Python", "pandas", "NumPy", "Jupyter", "Kaggle Notebooks", "Databricks"],
    metrics: [
      ["60+", "expert-level tasks prepared and recorded"],
      ["4", "bootstrap designs applied"],
      ["Go / no-go", "decision delivered with every audit"],
    ],
    diagram: {
      title: "Notebook audit workflow",
      caption: "The sequence each notebook audit follows, from a flawed notebook to a decision.",
      steps: [
        ["Reproduce", "Re-run the notebook cleanly and confirm the reported numbers"],
        ["Data quality", "Duplicates, sample balance, integrity, representativeness"],
        ["Root cause", "Find the step that makes the conclusion unsafe"],
        ["Correct", "Right unit, interval and design; rerun from a fresh kernel"],
        ["Report & decide", "Written report and a go / no-go"],
      ],
    },
    context:
      "Mercor Project is a Mercor project in the Recursive Self-Improvement domain (ML/RL research engineering). Contributors prepare expert-level evaluation tasks. Mine centre on ML evaluation notebooks whose analysis contains flaws: the task is to find them, correct the work, and state whether the conclusion should be acted on.",
    responsibilities: [
      "Prepared and recorded 60+ expert-level ML evaluation tasks.",
      "Created evaluation task specifications, prompts and metadata.",
      "Audited flawed ML evaluation notebooks using Python, pandas and NumPy.",
      "Reproduced results, performed data-quality checks and investigated root causes.",
      "Delivered corrected notebooks with written reports and go / no-go decisions.",
      "Revised tasks following reviewer feedback.",
    ],
    objectives: [
      "Decide, with evidence, whether each notebook's conclusion is safe to act on.",
      "Produce tasks that are precise, reproducible and reviewable by other experts.",
      "Keep every task within strict privacy, reproducibility and clean-execution rules.",
    ],
    scope: [
      "Experiment analysis (A/B)",
      "Confidence intervals",
      "Variance reduction",
      "Causal designs (difference-in-differences)",
      "Benchmark vs production traffic",
      "Event-log data quality",
      "LLM-as-judge calibration",
    ],
    methods: {
      title: "Techniques applied, and what each one protects against",
      rows: [
        ["Paired, cluster, stratified & block bootstrap", "An interval that matches how the data was generated: paired units, users with many events, strata, or time-correlated blocks", "Intervals that are too narrow because observations are not independent"],
        ["CUPED / variance reduction", "Use a pre-period covariate to remove explainable variance", "Underpowered tests and needlessly long experiments"],
        ["Difference-in-differences + pre-trend checks", "Compare changes, not levels, and verify the groups moved together beforehand", "Attributing a pre-existing trend to the treatment"],
        ["Sample ratio mismatch", "Test observed against expected allocation before reading metrics", "Broken assignment or logging silently biasing results"],
        ["Intention-to-treat", "Analyse units as randomised", "Bias from post-assignment behaviour such as dropout or non-compliance"],
        ["Benchmark-to-production reweighting + sensitivity", "Reweight benchmark results to the production mix and test how much the conclusion moves", "Benchmark wins that don't hold on real traffic"],
        ["Duplicate-event detection", "Find repeated events from retries or joins", "Inflated metrics in one arm or segment"],
        ["LLM-as-judge calibration", "Check automated judge scores against the intended standard", "Scaling an evaluation whose judge is biased or inconsistent"],
      ],
    },
    methodology: [
      "Reproduce first: run the notebook top to bottom in a clean environment and confirm the reported numbers before questioning them.",
      "Check the data before the statistics: duplicates, allocation (SRM), integrity, and whether the evaluation sample represents production.",
      "Match the method to the design: interval type, unit of analysis, ITT, variance reduction or difference-in-differences as the data requires.",
      "Correct and re-execute, then report: a corrected notebook, a written explanation of each issue, and an explicit go / no-go.",
    ],
    investigation: [
      "Root-cause work traces a wrong conclusion back to the step that introduced it, such as a duplicated event stream, an interval that ignores clustering, or an evaluation sample that does not match production. The fix is then verified by re-execution.",
    ],
    evidence: [
      { label: "Task content", note: "Confidential under the project's privacy requirements; nothing from it is reproduced here." },
      { label: "Sample notebook: experiment analysis audit", href: "/evidence/experiment-audit", note: "Executed pandas/NumPy notebook on synthetic data showing the same workflow." },
    ],
    outcomes: [
      "60+ expert-level ML evaluation tasks prepared and recorded.",
      "Each notebook audit delivered as a corrected notebook, a written report and a go / no-go decision.",
      "Tasks revised and resubmitted following reviewer feedback.",
    ],
    confidentiality:
      "Datasets, notebooks and task content are confidential. This page describes the methods and workflow only, and makes no claims about model performance or business impact.",
  },
  {
    slug: "api-regression-automation",
    title: "API Regression Automation: Postman, Newman and CI/CD",
    short: "API Regression Automation",
    org: "PharmaRun and Kare (cross-project practice)",
    role: "Designed and implemented",
    dates: "2024 – 2026",
    domain: "Automation",
    focus: ["API", "Automation", "CI/CD"],
    summary:
      "How I structure API regression so it runs on every deployment, prioritizes by risk and produces reports people actually read.",
    stack: ["Postman", "Newman", "GitHub Actions", "CI/CD", "HTML reporting"],
    diagram: {
      title: "Tiered regression as a release gate",
      caption: "How the three regression tiers gate code from pull request to release.",
      steps: [
        ["Pull request / deployment", "Tier 1 Newman checks run automatically"],
        ["Quality gate", "Tier 1 must pass to merge or deploy; HTML report per module"],
        ["Nightly & pre-production", "Tier 2: broader module suites"],
        ["Financial workflows", "Tier 3: payments and transactions, reported on their own"],
        ["Release review", "Reports and open defects reviewed; release validated"],
      ],
    },
    metrics: [
      ["3", "risk-based tiers"],
      ["208", "requests in one milestone suite"],
      ["554", "assertions in that suite"],
    ],
    context:
      "Two engagements with the same problem: APIs carrying money and medical data, changing quickly, and no automated way to know whether a deployment broke them. At PharmaRun I designed a tiered strategy and wired it into CI/CD. At Kare I built per-milestone Newman suites, structured from the start for CI adoption.",
    responsibilities: [
      "Designed the tiering and folder structure of the collections.",
      "Wrote requests, environment handling and assertions.",
      "Integrated Newman runs into CI/CD as quality gates with HTML reports.",
    ],
    objectives: [
      "Fast feedback on every PR or deployment without running everything.",
      "Deeper nightly and pre-production coverage.",
      "Separate, always-on protection for high-risk financial workflows.",
    ],
    scope: ["Authentication", "Orders and bookings", "Payments", "Role permissions", "Input and data validation", "State transitions"],
    methodology: [
      "Tier 1, PR/deployment checks: run on every PR or deployment and act as the deployment quality gate.",
      "Tier 2, nightly/pre-production suites: broader module coverage on a schedule.",
      "Tier 3, high-risk financial workflows: payments and transactions kept as their own tier because of business risk.",
      "Deep validation beyond status codes: authorization controls, state transitions and input/data validation (as applied at Kare).",
      "Module-level HTML reports published per run for release review.",
    ],
    evidence: [
      { label: "Runnable Postman collection", href: "/evidence/api-collection/", note: "Real collection that tests this site; run it with Newman." },
      { label: "CI workflow", href: "https://github.com/Cynthia-Mma/qa-portfolio-site/blob/main/.github/workflows/qa.yml", note: "GitHub Actions pipeline gating this portfolio." },
    ],
    outcomes: [
      "At PharmaRun: deployment quality gates with module-level reports per PR or deployment, contributing to a 40% reduction in manual regression effort.",
      "At Kare: 208 requests and 554 assertions in Milestone 3 alone, handed over CI-ready.",
    ],
  },
  {
    slug: "vigilearn",
    title: "Vigilearn: LMS Cloud Migration and WebRTC Performance",
    short: "Vigilearn: LMS & Live Classes",
    org: "Edutech-Vigilearn",
    role: "Quality Assurance Engineer",
    dates: "Jul 2023 – Jan 2024",
    domain: "Edtech",
    focus: ["Migration", "Performance", "Automation"],
    summary:
      "Validated a learning management system's migration from AWS to Azure and load-tested its live-class platform.",
    stack: ["Puppeteer", "JMeter", "Postman", "WebRTC internals", "BigBlueButton"],
    metrics: [
      ["AWS → Azure", "migration validated"],
      ["100", "concurrent interactive users / session"],
      ["7", "WebRTC quality metrics captured"],
    ],
    context:
      "An LMS serving multiple institutional school deployments was moving cloud providers. Its live-class layer (BigBlueButton over WebRTC) was also being evaluated against LiveKit. Product needed evidence of reliability after migration and of media quality and scalability before committing to a media stack.",
    responsibilities: [
      "Directed QA validation for the AWS to Azure migration.",
      "Functional, API, integration and system testing across environments and school deployments.",
      "Built the Puppeteer load-simulation script and ran performance and stress tests.",
    ],
    objectives: [
      "Prove the LMS and its third-party integrations behave the same after migration.",
      "Find the concurrency limit of an interactive live session.",
      "Produce comparable media-quality data for the LiveKit vs BigBlueButton decision.",
    ],
    scope: [
      "Post-migration functionality per school deployment",
      "Third-party integrations",
      "Live-class join, audio/video and recording",
      "Session stability under load",
    ],
    methodology: [
      "Puppeteer script simulating host and attendee flows: login, room join, microphone and webcam enablement, recording, in-session monitoring.",
      "Captured packet loss, jitter, round-trip time, media freeze, CPU, memory and participant join success rate under load.",
      "Generated JSON and HTML reports feeding the media-stack evaluation.",
      "Migration validated end-to-end per school deployment, not on a single reference tenant.",
    ],
    scenarios: [
      "Host and many attendees joining the same room in a short window",
      "Audio and video enabled for every participant at once",
      "Recording started and validated during a loaded session",
      "Session stability as participant count increases toward the limit",
    ],
    evidence: [
      { label: "Performance test plan (example)", href: "/evidence/performance-plan/", note: "Shows the JMeter structure I use. No results are claimed." },
      { label: "Puppeteer script and reports", note: "Company-owned, not published." },
    ],
    outcomes: [
      "Confirmed the platform supports 100 concurrent interactive participants per session; larger passive audiences are served via YouTube Live.",
      "Migration signed off across school deployments.",
      "Media-layer decision made with comparative data rather than assumption.",
    ],
  },
  {
    slug: "performance-testing",
    title: "Performance Testing: JMeter and Real-time Media",
    short: "Performance Testing",
    org: "PharmaRun and Vigilearn",
    role: "Designed and executed",
    dates: "2023 – Present",
    domain: "Performance",
    focus: ["Performance"],
    summary:
      "Load, stress and stability testing for transactional APIs and for live video, where \"fast\" means different things.",
    stack: ["JMeter", "Puppeteer", "WebRTC internals"],
    metrics: [
      ["100", "interactive users / session validated"],
    ],
    context:
      "Transactional APIs (orders, payments) fail by slowing down or erroring under concurrency. Live video fails by degrading: frozen video, jitter, dropped joins. These need different tools and metrics, and I have tested both.",
    responsibilities: [
      "Designed load models and test plans.",
      "Built JMeter plans for API and portal load at PharmaRun.",
      "Built Puppeteer-driven real-browser load for WebRTC at Vigilearn.",
      "Reported findings back to engineering before releases.",
    ],
    objectives: [
      "Validate API response times, throughput and stability ahead of releases (PharmaRun).",
      "Find the session concurrency limit and capture media-quality metrics (Vigilearn).",
    ],
    scope: ["Portal and API endpoints", "Live-class sessions"],
    methodology: [
      "API: JMeter load tests against the portal and APIs, validating response times, throughput and system stability ahead of production releases.",
      "Real-time media: real headless browsers via Puppeteer, because protocol-level tools cannot exercise WebRTC. Metrics: packet loss, jitter, RTT, media freeze, CPU, memory, join success.",
      "Results reported as findings with a recommended action, not raw graphs.",
    ],
    evidence: [
      { label: "JMeter test plan (.jmx)", href: "/evidence/performance-plan/", note: "Runnable plan against this site. No result numbers are published." },
    ],
    outcomes: [
      "PharmaRun: load-testing findings fed into engineering priorities ahead of releases.",
      "Vigilearn: 100 concurrent interactive participants per session confirmed.",
    ],
  },
  {
    slug: "rides-app",
    title: "Rides App: Vehicle Marketplace and AI-assisted Onboarding",
    short: "Rides App",
    org: "Rides App",
    role: "Quality Assurance Engineer (Contract)",
    dates: "Jan – Jul 2024",
    domain: "Marketplace",
    focus: ["API", "Automation", "AI feature"],
    summary:
      "Manual, API and automated testing for a car marketplace, including an AI feature that prefilled vehicle specifications from imported Instagram images.",
    stack: ["Postman", "Cypress", "Exploratory testing"],
    metrics: [
      ["20+", "critical workflows automated"],
      ["1", "AI feature validated pre-release"],
    ],
    context:
      "A vehicle marketplace supporting listings, user interactions, onboarding and marketplace operations. A novel AI-assisted onboarding feature was scheduled to ship with little structured test coverage, while listing, media and authentication paths were regressing quietly.",
    responsibilities: [
      "Manual and API testing across marketplace features.",
      "Automated critical user workflows.",
      "Designed validation for the AI-assisted onboarding feature.",
    ],
    objectives: [
      "Stabilize regression on authentication, listings, onboarding and transactions.",
      "Ship the AI onboarding feature with its failure modes known.",
    ],
    scope: ["Authentication", "Vehicle listings", "Onboarding", "Media uploads", "Marketplace transactions", "AI-prefilled vehicle specifications"],
    methodology: [
      "Automated 20+ critical workflows covering authentication, listings, onboarding and transactions.",
      "AI feature: verified the accuracy of AI-prefilled vehicle specifications and how the import flow handled edge cases.",
      "Regression and exploratory testing to surface usability, workflow and data-validation defects.",
    ],
    evidence: [{ label: "Test artefacts", note: "Client-owned, not published." }],
    outcomes: [
      "AI onboarding feature launched with edge cases surfaced before release.",
      "Usability, workflow and data-validation defects caught before release.",
    ],
  },
  {
    slug: "tutor-portal-ai-capstone",
    title: "Tutor Portal: Access-control Test Design with AI (Capstone)",
    short: "Tutor Portal: RBAC & AI Evaluation",
    org: "AI Evaluation Capstone",
    role: "Experiment design and evaluation",
    dates: "Capstone project",
    domain: "AI/ML Evaluation",
    focus: ["Access control", "AI evaluation"],
    summary:
      "A four-run experiment measuring how prompt and context engineering change the quality of AI-generated QA test plans for a role-based access-control problem.",
    stack: ["Claude", "Rubric design", "Context engineering"],
    metrics: [
      ["4", "comparative runs"],
      ["7", "rubric dimensions"],
      ["2", "access-control complaints modelled"],
    ],
    context:
      "Scenario: an LMS Tutor Portal with two reported access-control complaints: tutors could see courses not assigned to them, and could enter other tutors' live classes. The question was whether better prompts and better context produce test plans a QA lead could actually execute.",
    responsibilities: [
      "Designed the scenario and the experimental runs.",
      "Wrote the rubric and scored every output against it.",
      "Built a reusable QA context document.",
    ],
    objectives: [
      "Measure the effect of prompt-engineering and context-engineering strategies on AI-generated QA output.",
      "Identify the characteristic failure modes of AI-written security test plans.",
    ],
    scope: [
      "Course visibility by assignment (horizontal access control)",
      "Live-class entry authorization",
      "Test coverage, prioritization and execution readiness of generated plans",
    ],
    methodology: [
      "Four runs varying role prompting, explicit task instructions, constraints, output specifications and iterative refinement.",
      "A structured context document separating confirmed facts, assumptions, inferences, open questions and technical dependencies.",
      "Each output scored on seven dimensions: task understanding, test coverage, security testing depth, prioritization, factual accuracy, execution readiness and handling of uncertainty.",
    ],
    scenarios: [
      "Tutor requests a course they are not assigned to (by UI and by direct ID)",
      "Tutor joins another tutor's live class via a shared or guessed link",
    ],
    evidence: [{ label: "AI evaluation rubric", href: "/evidence/ai-rubric/", note: "The seven-dimension rubric, as a reusable template." }],
    outcomes: [
      "Documented model limitations: unsupported assumptions, excessive critical-priority classifications and missing application-specific evidence.",
      "A reusable QA context document that separates confirmed facts from assumptions, built to improve grounding and output reliability.",
    ],
    confidentiality:
      "This was an evaluation of AI-generated test plans. The generated test cases were not executed against a live application.",
  },
];

export const projectDomains = ["All", ...new Set(projects.map((p) => p.domain))];
