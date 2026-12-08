---
layout: ../../components/DocLayout.astro
title: BDD / Gherkin scenarios
description: Access-control and payment behaviour written as executable specifications, with negative paths alongside the happy path.
kind: sample
downloads:
  - href: /evidence/files/access-and-payments.feature
    label: .feature file
---

> **Sample system:** fictional *MedDrop* marketplace. No client data.

**Why I write these:** Gherkin is most useful as a shared contract between product, engineering and QA *before* implementation. I keep each scenario to one behaviour, use `Scenario Outline` for role matrices, and always assert the **persisted state** (database), not only the HTTP status.

Two scenarios here encode defect classes I have found in real systems: a payment button that called *verify* without ever *initializing* a transaction, and a status endpoint that accepted unsigned tokens.

```gherkin
@rbac @security
Feature: Role and ownership checks on orders

  Scenario Outline: Only the assigned pharmacy can move an order forward
    When "<user>" changes the status of order "O2" to "ACCEPTED"
    Then the response status is <status>
    And order "O2" has status "<final>" in the database

    Examples:
      | user | status | final    |
      | P2   | 200    | ACCEPTED |
      | P1   | 403    | PAID     |
      | C2   | 403    | PAID     |
      | R1   | 403    | PAID     |

  Scenario Outline: Tampered tokens are rejected on every protected route
    Given a valid token for "C1"
    When the token is modified by "<tampering>"
    And it is used to request "GET /orders/mine"
    Then the response status is 401

    Examples:
      | tampering                              |
      | changing the role claim to admin       |
      | setting the alg header to none         |
      | replacing the signature with garbage   |
      | using an expired token                 |

@payments
Feature: Checkout and payment

  Scenario: The UI must initialize a transaction before verifying it
    When "C1" clicks "Pay & Book"
    Then the first payment request is "initialize"
    And the user is redirected to the gateway
    And "verify" is only called after the gateway callback

  Scenario: Pressing Pay twice does not create two charges
    Given "C1" has a cart totalling 4,500.00 NGN
    When "C1" submits payment twice within one second
    Then exactly one payment is initialized with the gateway
```

The full file (two features, nine scenarios) is available to download above.
