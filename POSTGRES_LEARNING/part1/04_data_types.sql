DROP TABLE IF EXISTS basics.product_basic;

CREATE TABLE basics.product_basic(
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL, -- VARCHAR(100) = string 
  -- with maximum lengths of 100 characters.

  description TEXT,
  stock INTEGER DEFAULT 0,
  total_views BIGINT DEFAULT 0, -- BIGINT has more Capacity 
  -- to store larger numbers compared to INTEGER. BIGINT > INTEGER > SMALLINT
  price NUMERIC(10,2), -- This will be your exact decimal values. 
  -- 10 means total digits.
  -- 2 means digits after the decimal point.

  is_active BOOLEAN DEFAULT true,

  created_at TIMESTAMP DEFAULT NOW()
);

-- queries:
INSERT INTO basics.product_basic
  (name, description, stock, total_views, price, is_active)
VALUES 
  ('product 1', 'product desc', 100, 1200, 120, true),
  ('product 2', 'product desc', 120, 2000, 99.99, true),
  ('product 3', 'product desc', 150, 1600, 50, true),
  ('product 4', 'product desc', 180, 3200, 150, false);

SELECT * FROM basics.product_basic;

-- Now, let's suppose that when you are writing a query,
-- you only have to get the products that are active.

SELECT id, name, price, is_active
FROM basics.product_basic
WHERE is_active;

/*
-- if you're expecting a specific value for is_active:
SELECT id, name, price, is_active
FROM basics.product_basic
WHERE is_active = true;
*/

SELECT id, name, price, is_active
FROM basics.product_basic
WHERE price <= 100;

SELECT id, name, price, is_active
FROM basics.product_basic
WHERE name = 'product 1';

SELECT id, name, price, is_active
FROM basics.product_basic
WHERE price <= 100
  AND is_active;