# Sample system: fictional "MedDrop" pharmacy-delivery marketplace. No client data.
@rbac @security
Feature: Role and ownership checks on orders
  As a platform operator
  I want every order action to be authorized by role and ownership
  So that no user can read or change data that is not theirs

  Background:
    Given these users exist:
      | user | role     | pharmacy |
      | C1   | customer |          |
      | C2   | customer |          |
      | P1   | pharmacy | P1       |
      | P2   | pharmacy | P2       |
      | R1   | rider    |          |
    And order "O2" belongs to customer "C2" and pharmacy "P2"

  Scenario: A customer cannot read another customer's order
    When "C1" requests order "O2"
    Then the response status is 403 or 404
    And the response body contains no fields from order "O2"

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
  Scenario: A successful payment marks the order paid exactly once
    Given "C1" has a cart totalling 4,500.00 NGN
    When "C1" pays with the gateway test card for "success"
    Then order status is "PAID"
    And exactly one payment record exists with amount 4,500.00 NGN
    And the payment reference matches the gateway transaction

  Scenario: Pressing Pay twice does not create two charges
    Given "C1" has a cart totalling 4,500.00 NGN
    When "C1" submits payment twice within one second
    Then exactly one payment is initialized with the gateway

  Scenario: The UI must initialize a transaction before verifying it
    When "C1" clicks "Pay & Book"
    Then the first payment request is "initialize"
    And the user is redirected to the gateway
    And "verify" is only called after the gateway callback

  Scenario: Prescription-only items need a prescription
    Given the cart contains prescription-only item "RX-01"
    And no prescription has been uploaded
    When "C1" proceeds to checkout
    Then checkout is blocked with "A prescription is required for RX-01"
    And no payment is initialized
