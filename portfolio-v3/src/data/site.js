// Single source of truth for portfolio content.
// Every factual statement here is sourced from Cynthia's CV (public/cv/…pdf)
// or the previous portfolio version. Do not add employers, dates, metrics or
// credentials that are not confirmed in one of those sources.

export const identity = {
  name: "Cynthia Agwaraonye",
  title: "Senior QA Engineer",
  headline: ["Senior QA Engineer", "AI/ML Evaluation", "Data Quality", "Test Automation", "Software Quality Engineering"],
  valueProp:
    "I engineer quality for systems where failures are expensive: payments, permissions and multi-system integrations in production software, and the evaluation pipelines and experiment analyses behind AI and ML decisions. I find what breaks, prove why, and give teams a clear go / no-go.",
  specializations: [
    "Risk-based test strategy",
    "Tiered API regression in CI/CD",
    "Payment & transaction integrity",
    "Access-control & security testing",
    "AI model & agent evaluation",
    "ML experimentation & statistics",
    "Data quality & validation",
    "Accessibility (WCAG 2.2)",
  ],
  location: "Lagos, Nigeria",
  email: "agwaraonyecynthia@gmail.com",
  phone: "+234 708 606 9129",
  linkedin: "https://www.linkedin.com/in/cynthia-agwaraonye-45b649284",
  github: "https://github.com/Cynthia-Mma",
  repo: "https://github.com/Cynthia-Mma/qa-portfolio-site",
  cv: "/cv/Cynthia-Agwaraonye-QA-Engineer-CV.pdf",
};

// Facts only. Each one is stated in the CV.
// Experience, from CV dates: QA work continuous since Apr 2021 (5 yr 8 mo at Dec 2026),
// of which the first 16 months (Apr 2021 – Aug 2022) were a QA internship.
export const experienceYears = {
  qa: "5+",
  qaSince: "April 2021",
  fullTime: "4+",
  internshipMonths: 16,
};

export const glance = [
  ["5+ years", "in software QA since April 2021, across healthcare, fintech, edtech and marketplaces (4+ in full-time roles after a 16-month internship)"],
  ["60+", "expert-level ML evaluation tasks prepared for Mercor Project"],
  ["782 / 199", "test cases executed / confirmed defects on a 4-week healthcare engagement"],
  ["40%", "less manual regression effort at PharmaRun through Cypress and API automation"],
];

export const about = {
  paragraphs: [
    "I'm a Senior QA Engineer with 5+ years in software quality assurance (since April 2021, the first 16 months as a QA intern), testing products where defects have real consequences: an on-demand pharmaceutical logistics platform, a healthcare marketplace connecting patients, pharmacies and providers, a live-class learning management system, a vehicle marketplace, e-commerce products and fintech applications.",
    "I start by mapping how a product moves money, data and permissions between its users: roles, state transitions, integrations and the places those can disagree. Test strategy follows from that risk map. I build API and UI regression in Postman/Newman and Cypress and wire it into CI as a quality gate. I validate data in the database rather than trusting the UI, load-test with JMeter, and probe authentication and access control for the defects functional testing misses.",
    "When something breaks I investigate it to root cause using browser DevTools, network traces, API payloads, browser storage and backend logs, then write it up so an engineer can decide on a fix from the title alone.",
    "The same discipline carries into AI and ML work. On Mercor Project I audit flawed ML evaluation notebooks in Python, pandas and NumPy: reproducing results, checking data quality, applying bootstrap intervals, CUPED, difference-in-differences and sample-ratio checks, and delivering corrected notebooks with a go / no-go. I also evaluate model output against rubrics, and mentor aspiring QA engineers at HNG.",
  ],
  strengths: [
    ["Complex workflows", "Multi-role platforms: customer, pharmacy, logistics, provider, tutor and admin surfaces with permissions and state that interact."],
    ["Risk-based strategy", "A three-tier API regression strategy aligned to execution frequency and business risk, with financial workflows in their own tier."],
    ["Defect investigation", "Root cause from DevTools, network traces, payloads and logs. Reproducible reports, not symptoms."],
    ["Engineering collaboration", "Embedded in release cycles with product, design and engineering; stakeholder-ready release-readiness reports."],
  ],
};

export const principles = [
  {
    title: "Test the surface where the money is",
    body: "Payments, auth, and ownership checks get the deepest coverage first. Everything else is negotiable. A 30-bug regression on a settings page will not save you when the checkout button double-charges.",
  },
  {
    title: "One bug row per defect, one test per assertion",
    body: "Bugs are filed granularly so each fix can be triaged and shipped independently. Tests link one-to-one to bug IDs so a green build actually means the reported class is closed.",
  },
  {
    title: "Automation earns its keep in CI, not on a laptop",
    body: "A Cypress suite that only runs when I remember is worse than a checklist. I build automation to run headlessly in the pipeline as a deployment quality gate, with HTML reports published per PR or deployment for release review.",
  },
  {
    title: "Bug titles should read as instructions",
    body: '"[METHOD /path] · field · expected → actual · impact". A senior engineer should decide whether to fix a bug from the title alone. If the title needs the description to make sense, rewrite the title.',
  },
];

// Ten categories. Tools listed are only those confirmed by Cynthia.
export const skills = [
  {
    id: "functional",
    label: "Functional & Manual Testing",
    summary: "Requirement-based test design and execution across complete user journeys.",
    items: ["Test case design", "Regression", "Smoke & sanity", "Exploratory", "End-to-end workflows", "User acceptance testing", "Release validation"],
  },
  {
    id: "web-mobile",
    label: "Web & Mobile Testing",
    summary: "Multi-portal web apps and companion mobile apps, including real-time media.",
    items: ["Multi-role web portals", "Mobile applications", "Media uploads", "WebRTC live meetings", "Cross-environment testing", "Chrome DevTools"],
  },
  {
    id: "api",
    label: "API & Integration Testing",
    summary: "Field-level contract validation, state transitions and third-party integrations.",
    items: ["Postman", "Newman", "REST APIs", "Swagger / OpenAPI", "Payment gateway integration", "State-machine validation", "Input & data validation"],
  },
  {
    id: "automation",
    label: "Test Automation",
    summary: "UI and API suites built to run in CI, not on a laptop.",
    items: ["Cypress", "Newman", "Puppeteer", "Selenium", "Jest", "Nightwatch", "JavaScript"],
  },
  {
    id: "performance",
    label: "Performance Testing",
    summary: "Response time, throughput and stability before production releases.",
    items: ["JMeter", "Load & stress testing", "WebRTC quality metrics", "Concurrency validation"],
  },
  {
    id: "database",
    label: "Database Testing",
    summary: "Verifying what was actually persisted, not what the UI shows.",
    items: ["PostgreSQL", "SQL data validation", "Data integrity checks", "Post-migration data verification"],
  },
  {
    id: "security",
    label: "Security & Access Control",
    summary: "Authentication, authorization and tenant isolation on every write path.",
    items: ["JWT authentication testing", "Role-based access control", "IDOR / cross-tenant checks", "XSS, SQLi & SSRF payloads", "Sensitive data exposure"],
  },
  {
    id: "accessibility",
    label: "Accessibility Testing",
    summary: "Practical WCAG 2.2 AA checks. See the demonstration audit below.",
    items: ["WCAG 2.2 AA", "Keyboard & focus", "Semantic HTML & ARIA", "Colour contrast", "Accessible forms & errors"],
  },
  {
    id: "ai",
    label: "AI Quality Engineering",
    summary: "Rubric-based evaluation of model output, prompts and agent behaviour.",
    items: ["Model evaluation", "Rubric design & review", "Instruction-following", "Hallucination detection", "Prompt & context engineering", "Multimodal annotation"],
  },
  {
    id: "tools",
    label: "QA Tools & Collaboration",
    summary: "Defect management and delivery in Agile teams.",
    items: ["Jira", "Git & GitHub", "CI/CD pipelines", "Trello", "Agile / Scrum", "Technical documentation"],
  },
];

// Sanitized defect write-ups. Defect class, impact and investigation are kept;
// exploit-grade detail (internal hostnames, metadata IPs, exact private routes)
// is deliberately removed. See docs/AUDIT.md (C-2).
export const findings = [
  {
    title: "Pay & Book button skipped the payment gateway entirely",
    project: "Kare",
    severity: "Critical",
    category: "Payments",
    body: "The booking CTA called the payment-verification endpoint directly instead of initializing a gateway transaction and redirecting. Every patient saw \"Payment not successful\" without a payment ever being attempted. Root-caused by comparing the UI's network calls with the API contract.",
  },
  {
    title: "Appointment status endpoint accepted unsigned tokens",
    project: "Kare",
    severity: "Critical",
    category: "Authentication",
    body: "A status-change endpoint accepted a JWT with the signature algorithm set to none and attacker-chosen role claims, and also accepted a malformed bearer value. Signature verification was not being enforced on that route.",
  },
  {
    title: "Password hashes exposed in a public search response",
    project: "Kare",
    severity: "Critical",
    category: "Data exposure",
    body: "An unauthenticated, patient-facing search response serialized provider records including the password hash field. The same over-serialization appeared on multiple endpoints.",
  },
  {
    title: "Stored XSS promoted to public search through admin approval",
    project: "Kare",
    severity: "Critical",
    category: "Injection",
    body: "A script payload in a provider's name was accepted at registration, passed admin approval unchanged, and was then rendered in search results served to patients.",
  },
  {
    title: "Server-side request forgery via attachment URL",
    project: "Kare",
    severity: "Critical",
    category: "Injection",
    body: "A message attachment URL field accepted internal and cloud-metadata addresses with no scheme or host allow-listing. Any server-side fetch of that URL could have exposed infrastructure credentials.",
  },
  {
    title: "Provider could write to another provider's calendar",
    project: "Kare",
    severity: "Critical",
    category: "Access control",
    body: "Slot creation trusted the provider ID in the URL path without checking it against the authenticated provider. Any approved provider could create or pollute slots on any other provider's calendar (IDOR).",
  },
  {
    title: "Prescription medicines silently stored as over-the-counter",
    project: "Kare",
    severity: "Critical",
    category: "Data integrity",
    body: "The canonical prescription value crashed the API; every other capitalisation was silently coerced to OTC, so prescription-only medicines could be sold with no prescription requirement at checkout.",
  },
  {
    title: "Identical bookings accepted without de-duplication",
    project: "Kare",
    severity: "Critical",
    category: "Business logic",
    body: "Repeated identical booking requests (same patient, provider, date and time) each created a distinct appointment. Combined with the payment-gate defect, a trivial spam vector against provider queues.",
  },
  {
    title: "HTTP 201 returned while silently creating nothing",
    project: "Kare",
    severity: "Major",
    category: "API contract",
    body: "Slot creation returned 201 Created with \"0 slots added\" when the payload used alias field names. Any client trusting the status code believed the slot existed.",
  },
];

export const experience = [
  {
    role: "Expert Task Contributor, ML Evaluation and Experimentation",
    org: "Mercor",
    context: "Mercor Project · Recursive Self-Improvement (ML/RL research engineering) · Remote",
    dates: "Sep 2026 – Present",
    points: [
      "Prepared and recorded 60+ expert-level ML evaluation tasks.",
      "Audited flawed ML evaluation notebooks in Python, pandas and NumPy: reproduced results, ran data-quality checks, investigated root causes, and delivered corrected notebooks with written reports and go / no-go decisions.",
      "Applied paired, cluster, stratified and block bootstrap intervals; CUPED and variance reduction; difference-in-differences with pre-trend checks; SRM and intention-to-treat analysis; benchmark-to-production reweighting and sensitivity analysis; LLM-as-judge calibration.",
    ],
    project: "mercor-project",
  },
  {
    role: "Senior QA Engineer (Contract)",
    org: "Kare – The Bug Detective Limited",
    context: "Healthcare marketplace",
    dates: "Jun 2026 – Jul 2026",
    points: [
      "Owned end-to-end QA across patient, pharmacy, provider and admin modules: functional, API, integration, security and regression.",
      "Executed 782 test cases and identified 199 confirmed defects (65 Critical, 94 Major).",
      "Built CI-ready Newman regression suites; deep API validation of authorization controls, state transitions and input/data validation.",
      "Delivered a release-readiness report formally recommending against production release until critical blockers were resolved.",
    ],
    project: "kare-healthcare-marketplace",
  },
  {
    role: "Quality Assurance Engineer",
    org: "PharmaRun",
    context: "Pharmaceutical logistics & healthcare platform",
    dates: "Mar 2024 – Present",
    points: [
      "Own end-to-end QA across pharmacy, admin, customer and logistics portals and mobile applications.",
      "Designed a three-tier, risk-based API regression strategy; integrated Postman/Newman into CI/CD as deployment quality gates.",
      "Reduced manual regression effort by 40% through Cypress UI and API automation.",
      "JMeter performance and load testing ahead of production releases.",
    ],
    project: "pharmarun",
  },
  {
    role: "Quality Assurance Engineer (Contract)",
    org: "Rides App",
    context: "Vehicle marketplace",
    dates: "Jan 2024 – Jul 2024",
    points: [
      "Manual and API testing for listings, user interactions, onboarding and marketplace operations.",
      "Automated 20+ critical user workflows; validated an AI-assisted onboarding feature.",
    ],
    project: "rides-app",
  },
  {
    role: "Quality Assurance Engineer",
    org: "Edutech-Vigilearn",
    context: "Learning management solutions",
    dates: "Jul 2023 – Jan 2024",
    points: [
      "Directed QA validation of the LMS migration from AWS to Azure.",
      "Puppeteer automation and performance/stress testing of a WebRTC (BigBlueButton) live meeting platform.",
    ],
    project: "vigilearn",
  },
  {
    role: "QA Engineer",
    org: "TechVerse Innovations",
    context: "E-commerce & software solutions",
    dates: "Aug 2022 – Jul 2023",
    points: [
      "Authored and executed functional, regression and user acceptance test cases for web-based e-commerce products.",
      "Implemented Cypress automation for critical web workflows and worked with developers to run automated checks in CI.",
    ],
  },
  {
    role: "HNG Mentor, Curriculum & Assessment Development",
    org: "HNG Tech",
    context: "Technical mentorship & rubric-based assessment",
    dates: "2022 – Present",
    points: [
      "Designed curriculum and assessment materials supporting 10,000+ students; mentored 500+ aspiring QA engineers.",
      "Evaluated submissions in manual testing, API testing, test case design and defect reporting against detailed rubrics.",
    ],
  },
  {
    role: "Junior QA Engineer (Internship)",
    org: "NexaSoft",
    context: "Fintech software solutions",
    dates: "Apr 2021 – Aug 2022",
    points: [
      "Manual functional and regression testing for fintech applications; requirement-based test cases aligned to business rules.",
    ],
  },
];

export const aiExperience = [
  {
    role: "Expert Task Contributor, ML Evaluation and Experimentation",
    org: "Mercor",
    context: "Mercor Project · Sep 2026 – Present · ML/RL research engineering",
    points: [
      "60+ expert-level ML evaluation tasks: specifications, prompts and metadata, revised after reviewer feedback.",
      "Notebook audits ending in corrected analysis, a written report and a go / no-go decision.",
      "Jupyter, Kaggle and Databricks under strict privacy, reproducibility and clean-execution requirements.",
    ],
    href: "/projects/mercor-project",
  },
  {
    role: "Senior AI Data Annotator",
    org: "Outlier",
    context: "Multimodal data annotation & quality evaluation",
    points: [
      "Annotated 1,000+ videos across multimodal datasets at 97% annotation accuracy.",
      "Labelled content strictly against project guidelines, taxonomy definitions and edge-case rules, with calibration consistency.",
    ],
  },
  {
    role: "AI Evaluation & Training Projects",
    org: "Mercor",
    context: "Prompt, training & rubric-based assessment",
    points: [
      "Prompt design, refinement and instruction-following evaluation across complex technical and analytical tasks.",
      "Evaluated model responses against structured rubrics for quality, factual accuracy, relevance, completeness and internal consistency.",
      "Identified hallucinations, unsupported assumptions and reasoning gaps, with actionable feedback to improve reliability.",
    ],
  },
];

// AI/ML and data-quality capabilities. level: "applied" = done in paid work
// (with where), "knowledge" = studied / understood but not yet applied in paid
// work. Keep this distinction honest when editing.
export const aiSections = [
  {
    id: "model-eval",
    label: "A. AI model evaluation",
    intro: "Judging model and agent output against explicit criteria, and checking that the judges themselves are reliable.",
    items: [
      { name: "Model behaviour evaluation", level: "applied", where: "Mercor rubric evaluation; Outlier multimodal annotation (1,000+ videos, 97% accuracy)", detail: "Quality, factual accuracy, relevance, completeness, internal consistency; hallucinations and unsupported assumptions." },
      { name: "Benchmark testing", level: "applied", where: "Mercor Project", detail: "Whether benchmark results transfer to production traffic: benchmark-to-production reweighting and sensitivity analysis." },
      { name: "LLM-as-judge calibration", level: "applied", where: "Mercor Project", detail: "Checking an automated judge's scores agree with the intended standard before trusting them at scale." },
      { name: "Evaluation rubrics", level: "applied", where: "Mercor; HNG (2022 – present); prompt-engineering capstone", detail: "Dimensions, score anchors and justifications; consistency across evaluators." },
      { name: "Prompt & instruction-following assessment", level: "applied", where: "Mercor; capstone (4 runs × 7 dimensions)", detail: "Controlled comparisons of prompting and context strategies; instruction compliance." },
      { name: "Agent & tool-use testing", level: "applied", where: "AI evaluation work (agent testing); Mercor: Introduction to Agents, Nov 2026", detail: "Right tool chosen, result used, instructions respected, stops when it should." },
    ],
  },
  {
    id: "experimentation",
    label: "B. ML experimentation & statistical analysis",
    intro: "Deciding whether a measured difference is real, for the right population, with an honest interval.",
    items: [
      { name: "A/B test analysis", level: "applied", where: "Mercor Project", detail: "Auditing experiment analyses end to end, from assignment checks to the final decision." },
      { name: "Bootstrap confidence intervals", level: "applied", where: "Mercor Project", detail: "Paired, cluster, stratified and block bootstrap, chosen to match the data's dependence structure." },
      { name: "CUPED & variance reduction", level: "applied", where: "Mercor Project", detail: "Using pre-period covariates to tighten intervals without biasing the estimate." },
      { name: "Difference-in-differences", level: "applied", where: "Mercor Project", detail: "With pre-trend checks before relying on the parallel-trends assumption." },
      { name: "Sample ratio mismatch", level: "applied", where: "Mercor Project", detail: "Detecting broken assignment or logging before reading any metric." },
      { name: "Intention-to-treat analysis", level: "applied", where: "Mercor Project", detail: "Analysing as randomised, so post-assignment behaviour cannot bias the comparison." },
      { name: "Sensitivity analysis", level: "applied", where: "Mercor Project", detail: "How much the conclusion moves when assumptions or weights change." },
    ],
  },
  {
    id: "data-quality",
    label: "C. Data quality & validation",
    intro: "Making sure the data supports the conclusion before anyone computes one.",
    items: [
      { name: "Duplicate-event detection", level: "applied", where: "Mercor Project (event logs)", detail: "Finding repeated events from retries or joins that inflate one arm or segment." },
      { name: "Data integrity checks", level: "applied", where: "Mercor Project data-quality checks; database validation in QA", detail: "Reconciliation, referential integrity, canonical values." },
      { name: "Sample balance validation", level: "applied", where: "Mercor Project (SRM)", detail: "Expected versus observed allocation at the randomisation unit." },
      { name: "Benchmark representativeness", level: "applied", where: "Mercor Project", detail: "Reweighting benchmark data toward the production traffic mix." },
      { name: "Root-cause investigation", level: "applied", where: "Mercor Project; every QA role", detail: "From symptom to the step that introduced it, with evidence." },
      { name: "Missing-value detection", level: "knowledge", where: "Shown in the sample notebook", detail: "Quantifying and characterising missingness before choosing exclusion or imputation." },
    ],
  },
  {
    id: "repro",
    label: "D. Reproducibility & privacy",
    intro: "Analysis other people can rerun, trust and audit, without exposing data they shouldn't see.",
    items: [
      { name: "Clean notebook execution", level: "applied", where: "Mercor Project", detail: "Notebooks that run top to bottom in a fresh kernel with the same results." },
      { name: "Reproducible analytical workflows", level: "applied", where: "Mercor Project", detail: "Reproducing reported results before auditing them; fixed seeds and recorded environments." },
      { name: "Privacy-conscious data handling", level: "applied", where: "Mercor Project (strict privacy requirements)", detail: "Only the data the task needs; nothing confidential leaves the environment." },
      { name: "Evidence traceability", level: "applied", where: "Mercor Project written reports; QA defect reports", detail: "Every conclusion linked to the check or output that supports it." },
    ],
  },
];

export const aiBoundaries =
  "Experimentation and data-quality methods above were applied in evaluation and audit tasks on Mercor Project. I have not owned a production experimentation platform or production data pipelines, and I don't claim data engineering experience.";

// Confirmed tools, grouped by what they're used for.
export const techStack = [
  { use: "UI & end-to-end automation", tools: ["Cypress"], where: "PharmaRun, Rides, TechVerse, this site" },
  { use: "API testing & CI regression", tools: ["Postman", "Newman"], where: "PharmaRun, Kare, this site" },
  { use: "Performance & load testing", tools: ["JMeter"], where: "PharmaRun, Vigilearn" },
  { use: "Database validation", tools: ["PostgreSQL"], where: "QA data validation; SQL evidence sample" },
  { use: "Data analysis & ML evaluation", tools: ["Python", "pandas", "NumPy"], where: "Mercor Project" },
  { use: "Notebook & compute environments", tools: ["Jupyter", "Kaggle Notebooks", "Databricks"], where: "Mercor Project" },
];

// Senior QA engineering practices, each tied to verified work.
export const seniorPractices = [
  { name: "Risk-based testing strategy", how: "Depth follows business risk: payments, permissions and state changes first. Regression tiers are aligned to execution frequency and business risk.", proof: [["PharmaRun", "pharmarun"], ["Kare", "kare-healthcare-marketplace"]] },
  { name: "End-to-end test architecture", how: "Most regression at the API layer, a small set of critical Cypress journeys per role, database checks for what was persisted, and JMeter for load.", proof: [["PharmaRun", "pharmarun"]] },
  { name: "Tiered API regression automation", how: "Three tiers: PR/deployment checks, nightly and pre-production suites, and a dedicated tier for high-risk financial workflows.", proof: [["API regression", "api-regression-automation"]] },
  { name: "CI/CD quality gates", how: "Newman runs in the pipeline as a deployment gate, with module-level HTML reports per PR or deployment for release review.", proof: [["PharmaRun", "pharmarun"]] },
  { name: "Payment & transaction integrity", how: "Financial workflows in their own regression tier; payment flows traced from UI to gateway to stored state.", proof: [["PharmaRun", "pharmarun"], ["Kare", "kare-healthcare-marketplace"]] },
  { name: "Role-based access control", how: "Every write endpoint tested across roles and tenants: wrong role, wrong owner, forged or malformed token.", proof: [["Kare", "kare-healthcare-marketplace"], ["Tutor Portal", "tutor-portal-ai-capstone"]] },
  { name: "Multi-system integration testing", how: "Four portals plus mobile apps and third-party integrations; LMS integrations re-verified across school deployments after a cloud migration.", proof: [["PharmaRun", "pharmarun"], ["Vigilearn", "vigilearn"]] },
  { name: "Coverage & traceability", how: "One bug row per defect and one test per assertion, linked to bug IDs, so a green build means the reported class is closed.", proof: [["Kare", "kare-healthcare-marketplace"]] },
  { name: "Production release validation", how: "Release validation every cycle; migration sign-off; formal release-readiness recommendations.", proof: [["PharmaRun", "pharmarun"], ["Vigilearn", "vigilearn"], ["Kare", "kare-healthcare-marketplace"]] },
  { name: "Root-cause analysis", how: "DevTools, network traces, API responses, browser storage and backend logs, so reports separate frontend from backend faults.", proof: [["PharmaRun", "pharmarun"]] },
  { name: "Defect prioritization & risk assessment", how: "199 defects triaged into 65 critical, 94 major and 40 minor, with critical blockers driving a no-go.", proof: [["Kare", "kare-healthcare-marketplace"]] },
  { name: "Quality engineering collaboration", how: "Embedded in release cycles with product, design and engineering; mentoring 500+ aspiring QA engineers at HNG.", proof: [["PharmaRun", "pharmarun"]] },
];

// "How I approached it": problem → approach → result, from verified projects.
export const approaches = [
  {
    project: "PharmaRun", slug: "pharmarun",
    problem: "Hand-run regression before every release was the bottleneck, and payment and pharmacy APIs lacked consistent coverage.",
    approach: "Split regression into three risk-based tiers, put Newman in CI/CD as a deployment gate with per-module HTML reports, and automated critical UI workflows in Cypress.",
    result: "Manual regression effort down 40% across multiple portals; payment-flow defects caught before release.",
  },
  {
    project: "Kare", slug: "kare-healthcare-marketplace",
    problem: "A founder on a tight launch timeline needed a defensible release decision; earlier QA had only covered happy paths.",
    approach: "A four-layer pass on every write endpoint: field validation, cross-tenant abuse, state-machine violations, injection payloads. Plus per-milestone Newman suites.",
    result: "199 confirmed defects, 65 critical. The client accepted the recommendation to hold the launch.",
  },
  {
    project: "Vigilearn", slug: "vigilearn",
    problem: "Protocol-level load tools cannot exercise WebRTC, but the team needed real concurrency and media-quality limits.",
    approach: "Drove real headless browsers with Puppeteer through host and attendee flows, capturing packet loss, jitter, RTT, freezes, CPU, memory and join success.",
    result: "100 concurrent interactive users per session confirmed; the media-stack decision was made with data.",
  },
  {
    project: "Mercor Project", slug: "mercor-project",
    problem: "ML evaluation notebooks with flawed analyses whose conclusions could not be taken at face value.",
    approach: "Reproduce, check data quality, root-cause, re-analyse with the right interval and design, then decide.",
    result: "Corrected notebooks with written reports and a go / no-go for each task.",
  },
];

// Certificate images: the original files, unmodified, live in
// src/assets/certificates/ (optimised thumbnails) and public/certificates/
// (the full-size link serves this byte-identical original). Verify URLs and
// numbers are as printed on each certificate.
export const certifications = [
  {
    name: "Mastering Model Mechanics",
    issuer: "Mercor",
    date: "2026-11-16",
    signedBy: "Brendan Foody, CEO of Mercor",
    image: "/certificates/mercor-mastering-model-mechanics.png",
    certNumber: "MRC-2026-37B8XUKA",
    verify: "https://work.mercor.com/learn/verify/MRC-2026-37B8XUKA",
  },
  {
    name: "Introduction to Agents",
    issuer: "Mercor",
    date: "2026-11-06",
    signedBy: "Brendan Foody, CEO of Mercor",
    image: "/certificates/mercor-introduction-to-agents.png",
    certNumber: "MRC-2026-XAAT3PBJ",
    verify: "https://work.mercor.com/learn/verify/MRC-2026-XAAT3PBJ",
  },
  { name: "QA Scholar", issuer: "Garden Academy", date: null, image: null, verify: null },
];

export const education = [
  { degree: "B.Tech, Second Class Honours, Upper Division (2:1)", school: "The Federal University of Technology Owerri" },
];

export const nav = [
  ["About", "/#about"],
  ["Engineering", "/#engineering"],
  ["Skills", "/#skills"],
  ["Projects", "/#projects"],
  ["AI/ML & Data", "/#ai-quality"],
  ["Evidence", "/#evidence"],
  ["Accessibility", "/#accessibility"],
  ["Experience", "/#experience"],
  ["Contact", "/#contact"],
];
