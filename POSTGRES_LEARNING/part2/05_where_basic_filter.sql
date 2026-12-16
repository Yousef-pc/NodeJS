SELECT name, category, price, stock
FROM products
WHERE category IN ('electronics', 'furniture')
  AND price >= 1000;

SELECT name, category, price, stock
FROM products
WHERE (category = 'electronics' OR category = 'furniture')
  AND price >= 1000;

SELECT name, category, price, stock
FROM products
WHERE is_active = FALSE;