---
layout: ../../components/DocLayout.astro
title: Functional test cases
description: Sanitized functional test cases for order, payment and role-permission flows on the fictional MedDrop marketplace.
kind: sample
downloads:
  - href: /evidence/files/functional-test-cases.csv
    label: CSV (import into Jira/Xray, TestRail or a sheet)
---

> **Sample system:** fictional *MedDrop* marketplace. Written in my working format; no client data.

Each case has a single clear expected result, explicit test data, and a traceable risk. Negative and boundary cases sit next to the happy path, not in a separate "edge cases" file nobody runs.

<div class="table-wrap" tabindex="0" role="region" aria-label="Test cases">

| ID | Title | Preconditions | Steps | Expected result | Priority | Type |
|---|---|---|---|---|---|---|
| TC-ORD-001 | Customer places an order for an OTC item | Logged in as customer C1; item OTC-01 in stock at pharmacy P1 | 1. Add OTC-01 ×2 to cart 2. Checkout 3. Pay with test card *success* | Order status `PAID`; payment record amount = cart total; stock at P1 reduced by 2 | P1 | Functional |
| TC-ORD-002 | Prescription item cannot be bought without a prescription | Item RX-01 is prescription-only | 1. Add RX-01 to cart 2. Checkout without uploading a prescription | Checkout blocked with message "A prescription is required for RX-01"; no payment initialized | P1 | Negative |
| TC-ORD-003 | Medication type is case-sensitive and validated | API access as pharmacy P1 | `POST /medications` with `type` = `PRESCRIPTION`, `Prescription`, `otc`, `xyz` | Canonical value accepted; others rejected with 422 and field error; **never silently coerced** | P1 | API · boundary |
| TC-ORD-004 | Declined card leaves order unpaid | Customer C1 with cart | Pay with test card *declined* | Order stays `PENDING_PAYMENT`; user sees decline reason; no stock reserved beyond hold window | P1 | Negative |
| TC-ORD-005 | Double-submit on Pay does not double-charge | Customer C1 with cart | Click Pay twice quickly / replay the initialize request | One payment record; second request rejected or idempotent | P1 | Edge |
| TC-RBAC-001 | Customer cannot read another customer's order | Orders O1 (C1) and O2 (C2) exist | As C1, `GET /orders/O2` | 403 or 404; no fields of O2 in body | P1 | Security |
| TC-RBAC-002 | Pharmacy cannot update another pharmacy's order | O3 assigned to P2 | As P1, `PATCH /orders/O3/status` → `READY` | 403; O3 status unchanged in DB | P1 | Security |
| TC-RBAC-003 | Rider endpoints reject customer tokens | Customer token | `POST /deliveries/D1/complete` | 403 | P1 | Security |
| TC-RBAC-004 | Tampered JWT is rejected | Valid token for C1 | Change `role` claim to `admin`, keep signature / set `alg` to `none` | 401 on every protected route | P1 | Security |
| TC-STATE-001 | Order cannot skip states | Order in `PAID` | As P1 set status `DELIVERED` | 409/422; allowed transitions only `PAID→ACCEPTED→READY→…` | P1 | State machine |
| TC-SRCH-001 | Public search exposes only public fields | None | `GET /pharmacies/search?q=a` unauthenticated | Response contains no email, phone, password or hash fields | P1 | Security |
| TC-SRCH-002 | Search handles special characters | None | Search `<script>`, `' OR 1=1--`, emoji, 256-char string | No error; input rendered as text; results empty or relevant | P2 | Boundary |
| TC-A11Y-001 | Checkout is keyboard operable | Cart with one item | Complete checkout using keyboard only | All controls reachable in logical order; focus visible; no trap | P2 | Accessibility |

</div>
