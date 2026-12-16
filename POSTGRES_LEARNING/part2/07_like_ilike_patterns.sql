-- like -> Case sensitive pattern match.
-- ilike -> Case insensitive pattern match.
-- % -> any numbers or characters.
-- _ -> exactly one character.

INSERT INTO products (name, category, price, stock, is_active, sku, description)
VALUES
  ('Mechanical Keyboard', 'electronics', 3499.00, 20, TRUE, 'ELEC-KEY-002', 'RGB keyboard with blue switches'),
  ('Mechanical Keyboard', 'electronics', 3799.00, 12, TRUE, 'ELEC-KEY-003', 'RGB keyboard with red switches'),
  ('Mechanical Keyboard', 'electronics', 3999.00, 8, TRUE, 'ELEC-KEY-004', 'RGB keyboard with brown switches');

SELECT name, price
FROM products
WHERE name LIKE 'Wireless%'; -- % -> This means everything can
-- come after "Wireless".\

SELECT name, price
FROM products
WHERE name LIKE 'wireless%';

SELECT name, price
FROM products
WHERE name ILIKE 'Wireless%';

SELECT name, price
FROM products
WHERE name ILIKE 'wireless%';

SELECT name, price
FROM products
WHERE name ILIKE '%wireless%';

SELECT name, price
FROM products
WHERE sku ILIKE 'ELEC-KEY-___';

SELECT name, price
FROM products
WHERE name ILIKE '%chair%'
  OR description ILIKE '%chair%';