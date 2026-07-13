// Single source of truth for portfolio content.
// Edit this file to update anything on the page.

export const identity = {
  name: "Cynthia Agwaraonye",
  title: "Senior Quality Assurance Engineer",
  tagline: "API test automation. Security probing. Payments. Performance.",
  location: "Lagos, Nigeria",
  email: "agwaraonyecynthia@gmail.com",
  phone: "+234 708 606 9129",
  linkedin: "https://linkedin.com/in/cynthia-agwaraonye-45b649284",
  github: "https://github.com/Cynthia-Mma",
};

export const kpis = [
  ["4+", "years shipping tested software"],
  ["6", "products across fintech, healthtech, edtech, marketplaces"],
  ["199", "documented bugs on latest engagement"],
  ["65", "critical release blockers surfaced"],
  ["40%", "regression cycle time reclaimed"],
];

export const severity = { critical: 65, major: 94, minor: 40 };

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
    body: "A Cypress suite that only runs when I remember is worse than a checklist. Everything I automate is wired into GitHub Actions and gates the merge. Regression reports ship as build artefacts.",
  },
  {
    title: "Bug titles should read as instructions",
    body: '"[METHOD /path] · field · expected → actual · impact". A senior engineer should decide whether to fix a bug from the title alone. If the title needs the description to make sense, rewrite the title.',
  },
];

export const cases = [
  {
    id: "kare",
    title: "Kare — Healthcare Marketplace",
    role: "Senior QA Engineer (Contract) · The Bug Detective Ltd",
    dates: "Jun–Jul 2026",
    domain: "Healthtech",
    oneLiner:
      "Four-week deep-validation engagement across patient, pharmacy, provider, and admin surfaces of a healthcare platform. Formally recommended against production launch.",
    stack: ["Postman", "Newman", "Cypress", "SQL", "GitHub Actions"],
    impact: [
      ["782", "test cases"],
      ["199", "bugs raised"],
      ["65", "critical"],
      ["4", "milestones covered"],
    ],
    problem:
      "Client was on a tight go-live timeline. No automated regression existed, module coverage was uneven, and prior QA had focused on happy-path clicks. Founder needed a defensible release/no-release decision backed by evidence.",
    approach: [
      "Built Newman regression collections per milestone; 208 requests / 554 assertions in Milestone 3 alone, structured for CI adoption.",
      "Ran a four-layer deep-validation pass across every write endpoint: field-by-field type/format/enum validation, cross-tenant abuse, state-machine violations, SSRF/XSS/SQLi payload injection.",
      "Filed every field-level defect as its own bug row so triage could happen without opening each one. Wrote bug titles that read as instructions.",
      "Delivered a stakeholder test report (Word + HTML dashboard with SVG charts) with a clear release recommendation.",
    ],
    outcome:
      "199 bugs documented across 782 test cases (65 critical, 94 major, 40 minor). Uncovered platform blockers: JWT accepting alg=none + garbage bearers on PATCH endpoints; password_hash leaking on 5 endpoints including the patient-facing /care/search; frontend Pay & Book button skipping the Paystack redirect entirely. Client accepted the recommendation to hold the launch.",
  },
  {
    id: "pharmarun",
    title: "PharmaRun — On-Demand Pharmacy Marketplace",
    role: "Quality Assurance Engineer",
    dates: "Mar 2024 – Present",
    domain: "Healthtech",
    oneLiner:
      "End-to-end QA ownership across four user roles (customer, pharmacy, logistics, admin), portal + mobile app + APIs.",
    stack: ["Cypress", "Postman", "JMeter", "Jira", "Agile"],
    impact: [
      ["40%", "regression time saved"],
      ["4", "user roles"],
      ["20+", "Cypress workflows"],
      ["100%", "release-cycle coverage"],
    ],
    problem:
      "Regression was hand-cranked before every release; cycle time was the bottleneck. Payments and pharmacy operations lacked consistent API coverage.",
    approach: [
      "Automated 20+ critical Cypress workflows across customer + pharmacy roles.",
      "Built Postman collections covering auth, orders, payments, pharmacy management, and third-party integrations.",
      "Ran JMeter load tests against portal + APIs + mobile app to validate response time, throughput, and stability under load.",
      "Embedded in the release cycle with product, design, and engineering.",
    ],
    outcome:
      "Manual regression effort down ~40%. Payment-flow bugs caught pre-release. Load-testing findings folded back into engineering priorities.",
  },
  {
    id: "vigilearn",
    title: "Vigilearn — LMS + WebRTC Live Meetings",
    role: "Quality Assurance Engineer",
    dates: "Jul 2023 – Jan 2024",
    domain: "Edtech",
    oneLiner:
      "Validated an AWS → Azure cloud migration and delivered performance and stress testing for the live meeting platform.",
    stack: ["Puppeteer", "JMeter", "WebRTC internals", "Postman"],
    impact: [
      ["100", "concurrent interactive users per session"],
      ["YouTube Live", "used for larger passive audiences"],
      ["AWS → Azure", "migration validated"],
      ["7", "WebRTC quality metrics captured"],
    ],
    problem:
      "The LMS was migrating cloud providers and the WebRTC layer (BigBlueButton) needed evaluation against LiveKit for the media path. Product needed evidence of scalability + media quality before committing to either.",
    approach: [
      "Wrote a Puppeteer automation script simulating host + attendee flows: login, room join, mic + webcam enablement, recording, in-session monitoring.",
      "Captured WebRTC quality metrics under load: packet loss, jitter, RTT, media freeze, CPU, memory, participant join success rate.",
      "Generated JSON + HTML reports feeding the LiveKit vs BigBlueButton evaluation.",
      "Validated the LMS's AWS → Azure migration end-to-end across multiple school deployments.",
    ],
    outcome:
      "Confirmed the platform holds 100 interactive participants per session; larger passive audiences delivered via YouTube Live. Migration signed off. Media-layer decision made with data.",
  },
  {
    id: "rides",
    title: "Rides App — Vehicle Marketplace",
    role: "Quality Assurance Engineer (Contract)",
    dates: "Jan–Jul 2024",
    domain: "Marketplace",
    oneLiner:
      "Manual and API testing for a car marketplace, including validation of an AI-assisted onboarding feature that prefilled vehicle specs from Instagram image imports.",
    stack: ["Postman", "Cypress", "manual exploratory"],
    impact: [
      ["20+", "workflows automated"],
      ["AI feature", "onboarding-from-Instagram validated pre-release"],
    ],
    problem:
      "A novel AI-onboarding feature was scheduled to ship with limited structured test coverage; the marketplace had listing, media, and authentication paths that were regressing quietly.",
    approach: [
      "Automated 20+ critical user workflows: authentication, listings, onboarding, media uploads.",
      "Designed edge-case scenarios for the AI-assisted onboarding feature.",
      "Regression + exploratory testing to surface usability and data-validation issues.",
    ],
    outcome:
      "AI feature launched with edge cases surfaced pre-release. Marketplace regression pipeline stabilised.",
  },
];

export const findings = [
  {
    title: "Payment button bypasses Paystack redirect",
    project: "Kare",
    severity: "Critical",
    body: "Frontend 'Pay & Book' CTA POSTed the booking payload straight to /care/payments/verify instead of /initialize + Paystack redirect. Every patient saw 'Payment not successful' with no payment attempt made. Reproduced end-to-end with a network inspector.",
  },
  {
    title: "Admin approval pushes stored XSS live to public search",
    project: "Kare",
    severity: "Critical",
    body: "Provider registration accepted <script>alert(1)</script> as a name. Admin approval had no pre-approval sanity check. Approved via PATCH /admin/providers/:id/status; the raw script tag then appeared in /care/search results served to every patient.",
  },
  {
    title: "SSRF via message attachment URL",
    project: "Kare",
    severity: "Critical",
    body: "Consultation-message attachment_url accepted http://169.254.169.254/latest/meta-data/ (AWS metadata), http://localhost:6379 (Redis), and http://127.0.0.1:5432 (Postgres) with no scheme or host validation. Any server-side fetch would have exposed cloud credentials.",
  },
  {
    title: "PATCH /appointments/:id/status accepts alg=none JWT",
    project: "Kare",
    severity: "Critical",
    body: "The endpoint accepted a forged JWT with alg=none and attacker-set role claims and returned 200 with the status changed. Same endpoint also accepted a garbage bearer 'Bearer abc.def.ghi'. JWT signature was never being verified.",
  },
  {
    title: "password_hash leaked on patient-facing /care/search",
    project: "Kare",
    severity: "Critical",
    body: "The public care-locator response included the bcrypt password_hash for every registered provider — reachable without any authentication. Anonymous callers could enumerate providers and harvest hashes at scale.",
  },
  {
    title: "Provider can create slots on another provider's calendar",
    project: "Kare",
    severity: "Critical",
    body: "POST /providers/:other_id/slots accepted the URL id without checking it matched the JWT provider id. Any approved provider could vandalise or pollute any other provider's calendar.",
  },
  {
    title: "Prescription-type medications silently coerced to OTC",
    project: "Kare",
    severity: "Critical",
    body: "Submitting a prescription-type medication crashed the API. Every other capitalisation of the value was silently coerced to 'otc', meaning prescription meds were stored as OTC with no prescription requirement at checkout.",
  },
  {
    title: "Stacked bookings with no dedup",
    project: "Kare",
    severity: "Critical",
    body: "Six identical POSTs to /appointments (same patient, provider, date, time) all created distinct appointments. Combined with the missing payment gate, a trivial spam vector against provider queues.",
  },
  {
    title: "Silent slot drop on alias field names",
    project: "Kare",
    severity: "Major",
    body: "POST /providers/:id/slots returned HTTP 201 with '0 slots added' when the payload used slot_date/slot_time keys instead of date/time. Any client trusting the 201 status believed the slot was created.",
  },
];

export const timeline = [
  ["Apr 2021", "NexaSoft (fintech, junior)"],
  ["Aug 2022", "TechVerse (e-commerce)"],
  ["Jul 2023", "Vigilearn (LMS + WebRTC)"],
  ["Jan 2024", "Rides App (marketplace)"],
  ["Mar 2024", "PharmaRun (healthtech)"],
  ["Jun 2026", "Kare (contract, senior)"],
];

export const toolbelt = {
  api: {
    label: "API & Automation",
    chips: [
      ["Postman", "hot"], ["Newman", "hot"], ["Cypress", "hot"],
      ["Puppeteer", "hot"], ["JMeter", null], ["JavaScript", null],
      ["TypeScript", null], ["Contract", null], ["Integration", null],
      ["End-to-end", null],
    ],
  },
  security: {
    label: "Security Testing",
    chips: [
      ["JWT tampering", "danger"], ["alg=none forgery", "danger"],
      ["Cross-tenant / IDOR", "danger"], ["SSRF", "danger"],
      ["Stored XSS", "danger"], ["SQLi payload probing", "danger"],
      ["Password hash leak audits", "danger"], ["PII leak audits", "danger"],
    ],
  },
  perf: {
    label: "Performance & Data",
    chips: [
      ["JMeter (load/stress/soak)", null], ["WebRTC metrics", null],
      ["Rate-limit probing", null], ["SQL validation", null],
    ],
  },
  ci: {
    label: "CI/CD & Tooling",
    chips: [
      ["GitHub Actions", "hot"], ["Jenkins", "hot"], ["Newman in CI", "hot"],
      ["HTML regression reports", null], ["Git", null],
      ["Jira", null], ["Trello", null],
    ],
  },
};
