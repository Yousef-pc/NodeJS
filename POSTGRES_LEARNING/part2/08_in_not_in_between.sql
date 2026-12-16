-- IN -> To check if the value matches at least one of the
-- items inside our list.
-- NOT IN -> Value must not match any item from our list.
-- BETWEEN -> Value must be inside particular range.

SELECT name, category, price, stock
FROM products
WHERE category IN ('electronics', 'furniture');

SELECT name, category, price, stock
FROM products
WHERE category NOT IN ('electronics', 'furniture');

SELECT name, category, price, stock
FROM products
WHERE price BETWEEN 100 AND 2000;

SELECT name, category, price, stock
FROM products
WHERE price BETWEEN 100 AND 2000
  AND category NOT IN ('electronics', 'furniture');