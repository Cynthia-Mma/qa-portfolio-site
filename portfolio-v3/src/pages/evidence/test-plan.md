---
layout: ../../components/DocLayout.astro
title: Test strategy & release test plan
description: A risk-based test strategy and release test plan for a multi-role delivery marketplace, in the format I use on real projects.
kind: template
---

> **Sample system:** *"MedDrop"* is a fictional pharmacy-delivery marketplace used for all sanitized samples on this site. It mirrors the shape of systems I have tested (four roles, payments, logistics, mobile + web + API) but contains no client data, names or URLs.

## Part 1: Test strategy

### 1.1 Product and quality goals

MedDrop lets **customers** order medicines, **pharmacies** accept and prepare orders, **riders** deliver them and **admins** oversee all three. The quality goals, in priority order:

1. Nobody is charged incorrectly, and every payment state matches the order state.
2. No user can see or change another user's data, and no role can perform another role's actions.
3. Prescription-only medicines are never sold without a prescription.
4. Core journeys work on supported browsers and mobile app versions.
5. The platform stays responsive at expected peak load.

### 1.2 Risk assessment

<div class="table-wrap" tabindex="0" role="region" aria-label="Risk matrix">

| Area | Likelihood | Impact | Risk | Test depth |
|---|---|---|---|---|
| Payments & refunds | Medium | Critical | **High** | API + UI + DB reconciliation, every release |
| Role & ownership checks (RBAC, IDOR) | Medium | Critical | **High** | Negative API tests per endpoint, every release |
| Order state machine | High | High | **High** | State-transition tests, every release |
| Prescription rules | Low | Critical | **High** | Enum, case and bypass tests |
| Search & catalogue | Medium | Medium | Medium | Functional + data validation |
| Notifications | Medium | Low | Low | Smoke + exploratory |
| Profile settings | Low | Low | Low | Smoke |

</div>

### 1.3 Test levels and types

- **API (Postman/Newman):** contract, field validation, negative and authorization tests. The bulk of the regression lives here because it is fast and stable.
- **UI end-to-end (Cypress):** a small set of critical journeys per role, not every permutation.
- **Database (PostgreSQL):** reconciliation of orders, payments and stock after API operations.
- **Performance (JMeter):** load at expected peak; stress to find the breaking point.
- **Security-focused functional testing:** token tampering, IDOR, injection payloads, sensitive data in responses.
- **Accessibility:** WCAG 2.2 AA checks on customer-facing flows (automated axe + keyboard + screen reader).
- **Exploratory:** time-boxed charters on new features and high-risk changes.

### 1.4 Regression tiers

<div class="table-wrap" tabindex="0" role="region" aria-label="Regression tiers">

| Tier | Trigger | Contents | Gate |
|---|---|---|---|
| 1 · Smoke | Every PR / deployment | Auth, create order, pay, critical reads | Blocks merge / deploy |
| 2 · Full | Nightly + pre-production | All modules, negative tests, RBAC matrix | Blocks release |
| 3 · Financial | Every deployment touching payments + nightly | Payment, refund, wallet, reconciliation | Blocks release |

</div>

### 1.5 Environments and data

- Dedicated QA environment with seeded accounts for every role, and a second pharmacy/customer pair for cross-tenant tests.
- Payment gateway in **test mode only**; test cards for success, decline, and 3-D Secure.
- No production data. Personal data in seeds is synthetic.

## Part 2: Release test plan (Release 2.4)

### 2.1 Scope

**In scope:** scheduled-delivery feature, refund flow change, rider app 3.1, regression tiers 1–3.
**Out of scope:** admin reporting (no changes); third-party gateway internals.

### 2.2 Entry criteria

- Build deployed to QA with release notes and migration scripts applied.
- Tier 1 green on the release branch.
- Acceptance criteria for new stories agreed and testable.

### 2.3 Exit criteria

- 100% of planned high-risk tests executed; ≥ 95% of all planned tests executed.
- **Zero open Critical defects**; Major defects either fixed or accepted in writing by the product owner.
- Tier 2 and Tier 3 green on the release candidate.
- Performance at expected peak within the agreed thresholds (p95 and error rate).

### 2.4 Schedule and responsibilities

<div class="table-wrap" tabindex="0" role="region" aria-label="Schedule">

| Day | Activity | Owner |
|---|---|---|
| 1 | Test design review with dev + product | QA |
| 2–4 | New-feature testing, exploratory charters | QA |
| 4 | Performance run on release candidate | QA |
| 5 | Full regression, defect retest, release-readiness report | QA |
| 5 | Go / no-go | Product, Eng lead, QA |

</div>

### 2.5 Defect management

- Severity reflects user/business impact; priority is agreed at triage.
- One defect per root symptom. Titles follow: `[METHOD /path] · field · expected → actual · impact`.
- Every Critical gets a regression test before it is closed.

### 2.6 Reporting

A release-readiness report goes to stakeholders: execution summary, open defects by severity, risks accepted, and a clear **go / no-go recommendation with reasons**. See the [release QA report for this site](/release-qa-report) for the format.
