INSERT INTO products (name, category, price, stock, sku, description)
VALUES
  ('Temp Product 1 - Delete Me', 'electronics', 1899.00, 35, 'TEMP-DEL-001', 'Temporary product for DELETE practice'),
  ('Temp Product 2 - Delete Me', 'furniture', 6499.00, 6, 'TEMP-DEL-002', 'Temporary product for DELETE practice'),
  ('Temp Product 3 - Delete Me', 'stationery', 349.00, 80, 'TEMP-DEL-003', 'Temporary product for DELETE practice'),
  ('Temp Product 4 - Delete Me', 'electronics', 2799.00, 18, 'TEMP-DEL-004', 'Temporary product for DELETE practice');

SELECT name, category, sku
FROM products
WHERE sku LIKE 'TEMP-DEL-___';

DELETE FROM products
WHERE sku LIKE 'TEMP-DEL-___';

SELECT name, category, sku
FROM products
WHERE sku LIKE 'TEMP-DEL-___';