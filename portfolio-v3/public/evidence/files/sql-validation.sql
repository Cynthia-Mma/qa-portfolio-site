-- =====================================================================
-- SQL data validation: sample for the fictional "MedDrop" marketplace.
-- No client data. Section 1 builds a sample schema and seeds it with a few
-- deliberately planted defects; Section 2 is the validation suite.
-- Run:  psql -v ON_ERROR_STOP=1 -f sql-validation.sql
-- Each check returns the offending rows; an empty result is a pass.
-- =====================================================================

DROP SCHEMA IF EXISTS meddrop CASCADE;
CREATE SCHEMA meddrop;
SET search_path = meddrop;

-- ---------- Section 1: schema + seed ---------------------------------
CREATE TABLE users (
  id        serial PRIMARY KEY,
  email     text NOT NULL UNIQUE,
  role      text NOT NULL,            -- intentionally no CHECK: we validate it below
  pharmacy_id int
);
CREATE TABLE pharmacies (id serial PRIMARY KEY, name text NOT NULL);
CREATE TABLE products (
  id serial PRIMARY KEY,
  name text NOT NULL,
  type text NOT NULL                    -- expected: 'otc' | 'prescription'
);
CREATE TABLE orders (
  id serial PRIMARY KEY,
  customer_id int NOT NULL REFERENCES users(id),
  pharmacy_id int NOT NULL REFERENCES pharmacies(id),
  status text NOT NULL,
  total_kobo bigint NOT NULL,
  prescription_id int,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE order_items (
  order_id int NOT NULL REFERENCES orders(id),
  product_id int NOT NULL REFERENCES products(id),
  qty int NOT NULL,
  unit_price_kobo bigint NOT NULL
);
CREATE TABLE payments (
  id serial PRIMARY KEY,
  order_id int NOT NULL,                -- intentionally no FK: orphan check below
  amount_kobo bigint NOT NULL,
  status text NOT NULL,                 -- 'success' | 'failed' | 'pending'
  gateway_ref text NOT NULL
);

INSERT INTO pharmacies (name) VALUES ('Pharmacy One'), ('Pharmacy Two');
INSERT INTO users (email, role, pharmacy_id) VALUES
  ('c1@example.test', 'customer', NULL),
  ('c2@example.test', 'customer', NULL),
  ('p1@example.test', 'pharmacy', 1),
  ('p2@example.test', 'pharmacy', NULL),   -- DEFECT: pharmacy user without pharmacy
  ('r1@example.test', 'Rider', NULL);      -- DEFECT: role casing drift
INSERT INTO products (name, type) VALUES
  ('Paracetamol 500mg', 'otc'),
  ('Amoxicillin 500mg', 'prescription'),
  ('Cough syrup', 'OTC');                  -- DEFECT: enum casing drift
INSERT INTO orders (customer_id, pharmacy_id, status, total_kobo, prescription_id) VALUES
  (1, 1, 'PAID',      300000, NULL),       -- ok
  (1, 1, 'PAID',      450000, NULL),       -- DEFECT: total != items; Rx without prescription
  (2, 2, 'DELIVERED', 120000, NULL),       -- DEFECT: delivered but no successful payment
  (2, 1, 'PAID',      200000, NULL);       -- DEFECT: paid twice
INSERT INTO order_items VALUES
  (1, 1, 2, 150000),
  (2, 1, 1, 150000), (2, 2, 1, 250000),
  (3, 1, 1, 120000),
  (4, 3, 1, 200000);
INSERT INTO payments (order_id, amount_kobo, status, gateway_ref) VALUES
  (1, 300000, 'success', 'T-1001'),
  (2, 450000, 'success', 'T-1002'),
  (3, 120000, 'failed',  'T-1003'),
  (4, 200000, 'success', 'T-1004'),
  (4, 200000, 'success', 'T-1005'),
  (99, 50000, 'success', 'T-1099');        -- DEFECT: orphan payment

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
