---
layout: ../../components/DocLayout.astro
title: SQL data validation (PostgreSQL)
description: Reconciliation and integrity checks I run after API operations, executed against a seeded sample schema with planted defects.
kind: exec
downloads:
  - href: /evidence/files/sql-validation.sql
    label: .sql (schema, seed and checks)
---

> **Sample system:** fictional *MedDrop* schema with synthetic data. The output below is the **real output** of running the file in PostgreSQL 16 (`psql -v ON_ERROR_STOP=1 -f sql-validation.sql`) on 8 December 2026.

**Why:** the UI and even the API can report success while the database disagrees. These checks verify what was actually persisted: money reconciles, references resolve, business rules hold and enum values have not drifted. Every query returns the *offending rows*, so an empty result is a pass and a non-empty one is already a defect report.

The seed plants **8 defects**. The suite found **all 8**; check V7 is a control that correctly passes.

<div class="table-wrap" tabindex="0" role="region" aria-label="Validation checks">

| Check | Rule | Planted defect | Result |
|---|---|---|---|
| V1 | Order total = sum of items | Order 2 total inflated | Found |
| V2 | Paid orders have exactly one matching successful payment | Order 3 delivered unpaid; order 4 paid twice | Found (2) |
| V3 | No orphan payments | Payment for order 99 | Found |
| V4 | Prescription items need a prescription | Order 2 contains Amoxicillin without one | Found |
| V5 | Canonical enum values | `OTC`, `Rider` casing drift | Found (2) |
| V6 | Pharmacy users belong to a pharmacy | User 4 | Found |
| V7 | Unique gateway references | none (control) | Pass |

</div>

## Validation suite

```sql
-- ---------- Section 2: validation suite ------------------------------
\echo '== V1 order total must equal the sum of its items'
SELECT o.id AS order_id, o.total_kobo, SUM(i.qty * i.unit_price_kobo) AS items_kobo
FROM orders o JOIN order_items i ON i.order_id = o.id
GROUP BY o.id, o.total_kobo
HAVING o.total_kobo <> SUM(i.qty * i.unit_price_kobo)
ORDER BY o.id;

\echo '== V2 paid / later-state orders need exactly one successful payment of the same amount'
SELECT o.id AS order_id, o.status, o.total_kobo,
       COUNT(p.id) FILTER (WHERE p.status = 'success') AS successful_payments,
       COALESCE(SUM(p.amount_kobo) FILTER (WHERE p.status = 'success'), 0) AS paid_kobo
FROM orders o LEFT JOIN payments p ON p.order_id = o.id
WHERE o.status IN ('PAID', 'ACCEPTED', 'READY', 'DELIVERED')
GROUP BY o.id, o.status, o.total_kobo
HAVING COUNT(p.id) FILTER (WHERE p.status = 'success') <> 1
    OR COALESCE(SUM(p.amount_kobo) FILTER (WHERE p.status = 'success'), 0) <> o.total_kobo
ORDER BY o.id;

\echo '== V3 payments must reference an existing order'
SELECT p.id AS payment_id, p.order_id, p.gateway_ref
FROM payments p LEFT JOIN orders o ON o.id = p.order_id
WHERE o.id IS NULL;

\echo '== V4 prescription items require a prescription on the order'
SELECT DISTINCT o.id AS order_id, pr.name AS product
FROM orders o
JOIN order_items i ON i.order_id = o.id
JOIN products pr ON pr.id = i.product_id
WHERE pr.type = 'prescription' AND o.prescription_id IS NULL;

\echo '== V5 enum values must be canonical (no silent casing drift)'
SELECT 'products.type' AS column_name, type AS value, COUNT(*) FROM products
  WHERE type NOT IN ('otc', 'prescription') GROUP BY type
UNION ALL
SELECT 'users.role', role, COUNT(*) FROM users
  WHERE role NOT IN ('customer', 'pharmacy', 'rider', 'admin') GROUP BY role;

\echo '== V6 every pharmacy user must belong to a pharmacy'
SELECT id AS user_id, email FROM users WHERE role = 'pharmacy' AND pharmacy_id IS NULL;

\echo '== V7 gateway references must be unique'
SELECT gateway_ref, COUNT(*) FROM payments GROUP BY gateway_ref HAVING COUNT(*) > 1;
```

## Actual output

```text
== V1 order total must equal the sum of its items
 order_id | total_kobo | items_kobo 
----------+------------+------------
        2 |     450000 |     400000
(1 row)

== V2 paid / later-state orders need exactly one successful payment of the same amount
 order_id |  status   | total_kobo | successful_payments | paid_kobo 
----------+-----------+------------+---------------------+-----------
        3 | DELIVERED |     120000 |                   0 |         0
        4 | PAID      |     200000 |                   2 |    400000
(2 rows)

== V3 payments must reference an existing order
 payment_id | order_id | gateway_ref 
------------+----------+-------------
          6 |       99 | T-1099
(1 row)

== V4 prescription items require a prescription on the order
 order_id |      product      
----------+-------------------
        2 | Amoxicillin 500mg
(1 row)

== V5 enum values must be canonical (no silent casing drift)
  column_name  | value | count 
---------------+-------+-------
 products.type | OTC   |     1
 users.role    | Rider |     1
(2 rows)

== V6 every pharmacy user must belong to a pharmacy
 user_id |      email      
---------+-----------------
       4 | p2@example.test
(1 row)

== V7 gateway references must be unique
 gateway_ref | count 
-------------+-------
(0 rows)
```
