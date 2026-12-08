// Single source of truth for portfolio content.
// Every factual statement here is sourced from Cynthia's CV (public/cv/…pdf)
// or the previous portfolio version. Do not add employers, dates, metrics or
// credentials that are not confirmed in one of those sources.

export const identity = {
  name: "Cynthia Agwaraonye",
  title: "Senior QA Engineer",
  rail: "QA Engineering · API & Automation · Security · Performance",
  valueProp:
    "I test the workflows where failures cost the most (payments, authentication, role-based access and data integrity) across web, mobile and API layers, and turn what I find into evidence engineering teams can act on.",
  specializations: [
    "API & integration testing",
    "Cypress & Newman automation in CI",
    "Security & access-control testing",
    "Performance testing with JMeter",
    "AI model evaluation",
    "Accessibility testing (WCAG 2.2)",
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
export const glance = [
  ["4+ years", "software QA across healthcare, fintech, edtech and marketplaces"],
  ["782 / 199", "test cases executed / confirmed defects on a 4-week healthcare engagement"],
  ["40%", "less manual regression effort at PharmaRun through Cypress and API automation"],
  ["100", "concurrent interactive users per session validated on a WebRTC platform"],
];

export const about = {
  paragraphs: [
    "I'm a QA Engineer with 4+ years of experience testing products where defects have real consequences: an on-demand pharmaceutical logistics platform, a healthcare marketplace connecting patients, pharmacies and providers, a live-class learning management system, a vehicle marketplace, e-commerce products and fintech applications.",
    "I start by mapping how a product moves money, data and permissions between its users: roles, state transitions, integrations and the places those can disagree. Test strategy follows from that risk map. I build API and UI regression in Postman/Newman and Cypress and wire it into CI as a quality gate. I validate data in the database rather than trusting the UI, load-test with JMeter, and probe authentication and access control for the defects functional testing misses.",
    "When something breaks I investigate it to root cause using browser DevTools, network traces, API payloads, browser storage and backend logs, then write it up so an engineer can decide on a fix from the title alone. Alongside product QA I evaluate AI model output against rubrics, mentor aspiring QA engineers at HNG, and design the assessments they are graded against.",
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

export const aiCapabilities = [
  ["Model evaluation", "Scoring responses against structured criteria: quality, factual accuracy, relevance, completeness and internal consistency."],
  ["Rubric writing & review", "Seven-dimension rubric for AI-generated QA artefacts; years of rubric-based grading at HNG where consistency across graders matters."],
  ["Prompt evaluation", "Controlled multi-run comparisons of prompting strategies: role prompting, explicit constraints, output specifications and iterative refinement."],
  ["Context & instruction-following", "Structured context documents that separate confirmed facts, assumptions, inferences and open questions, then checking whether output respects them."],
  ["Agent & tool-use behaviour", "Whether an agent chose the right tool, used its result, stayed within instructions and stopped when it should. Mercor Academy: Introduction to Agents."],
  ["Failure classification", "Tagging failures by type (hallucination, unsupported assumption, reasoning gap, priority inflation, missing evidence) so patterns are measurable."],
  ["Evaluation consistency", "97% accuracy across 1,000+ annotated videos; calibration against guidelines and edge-case rules."],
  ["AI feature testing", "Validated an AI-assisted onboarding feature at Rides that prefilled vehicle specs from imported images: output accuracy and edge cases."],
];

export const certifications = [
  { name: "Introduction to Agents", issuer: "Mercor Academy" },
  { name: "Mastering Model Mechanics", issuer: "Mercor Academy" },
  { name: "QA Scholar", issuer: "Garden Academy" },
];

export const education = [
  { degree: "B.Tech, Second Class Honours, Upper Division (2:1)", school: "The Federal University of Technology Owerri" },
];

export const nav = [
  ["About", "/#about"],
  ["Skills", "/#skills"],
  ["Projects", "/#projects"],
  ["Evidence", "/#evidence"],
  ["Accessibility", "/#accessibility"],
  ["AI Quality", "/#ai-quality"],
  ["Experience", "/#experience"],
  ["Contact", "/#contact"],
];
