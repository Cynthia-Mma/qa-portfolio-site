---
layout: ../../components/DocLayout.astro
title: Jira-style bug report
description: A real Major defect from a healthcare marketplace engagement, rewritten with identifiers removed, in the format I file defects.
kind: sample
---

> **Provenance:** the defect is real: a Major issue from the Kare engagement (2026), summarised on the [case study](/projects/kare-healthcare-marketplace). This write-up is a **reconstruction in my reporting format**: IDs, tokens, dates and routes are replaced, and request/response values are illustrative.

<div class="table-wrap" tabindex="0" role="region" aria-label="Bug report fields">

| Field | Value |
|---|---|
| **Key** | QA-1xx |
| **Title** | `[POST /providers/{id}/slots] · slot_date/slot_time aliases · expected 422 → actual 201 "0 slots added" · providers believe slots exist` |
| **Type** | Bug |
| **Severity** | Major |
| **Priority** | High (proposed) |
| **Component** | Provider scheduling API |
| **Environment** | QA · API build from milestone 3 · Postman / Newman |
| **Labels** | api-contract, validation, silent-failure |

</div>

## Summary

Slot creation returns **HTTP 201 Created** when the payload uses `slot_date` / `slot_time` instead of the documented `date` / `time`, but creates **nothing**. The body says `"0 slots added"`. Any client (including our own frontend) that trusts the status code reports success to the provider.

## Steps to reproduce

1. Authenticate as an approved provider (`provider_A`).
2. Send:
   ```http
   POST /providers/{provider_A_id}/slots
   Authorization: Bearer <provider_A token>
   Content-Type: application/json

   { "slots": [ { "slot_date": "2026-07-01", "slot_time": "09:00" } ] }
   ```
3. Observe the response.
4. `GET /providers/{provider_A_id}/slots?date=2026-07-01`.

## Expected

`422 Unprocessable Entity` with a field-level error naming the unknown/missing fields, **or** the aliases are accepted and the slot is created. A 2xx must never mean "nothing happened".

## Actual

```http
HTTP/1.1 201 Created
{ "message": "0 slots added", "data": [] }
```

Step 4 returns an empty list: no slot was created.

## Impact

- Providers see a success toast but have no availability, so patients cannot book them. This failure is silent, so it would surface as lost bookings rather than errors.
- Monitoring based on 5xx/4xx rates will never detect it.

## Evidence

- Newman assertion `status is 422` failing with 201 on the alias-field request.
- Response bodies for steps 3 and 4.

## Suggested fix

Validate the request body against the schema and reject unknown/missing required fields with 422. Return 201 only when at least one slot is persisted. Add a contract test for this case to the Tier 1 suite.

## Notes for triage

If other bulk-create endpoints share the same validation layer, they may silently ignore unknown keys too: worth a sweep with the same negative test.
