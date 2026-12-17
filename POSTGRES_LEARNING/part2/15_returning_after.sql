--  Returning usually returns back the rows that are
-- inserted, updated or deleted immediately.

INSERT INTO products (name, category, price, stock, sku, description)
VALUES
  ('Temp Product 5 - Delete Me', 'electronics', 999.00, 10, 'TEMP-DEL-005', 'Temp insert returning practice'),
  ('Temp Product 6 - Delete Me', 'stationery', 49.00, 25, 'TEMP-DEL-006', 'Temp insert returning practice')
RETURNING id, name, category, sku, price, created_at;

UPDATE products
SET price = ROUND(price * 1.1, 2),
  description = 'Temporary insert returning practice'
WHERE sku IN ('TEMP-DEL-005', 'TEMP-DEL-006')
RETURNING id, name, sku, price, description;

DELETE FROM products
WHERE sku IN ('TEMP-DEL-005', 'TEMP-DEL-006')
RETURNING id, name, sku;