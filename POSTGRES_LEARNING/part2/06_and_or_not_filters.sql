-- AND -> Every condition must be true.
-- OR -> At least one condition must be true.
-- NOT -> Reverse or exclude a condition.

SELECT name, category, price, stock
FROM products
WHERE category = 'electronics'
  AND price >= 1000;

SELECT name, category, price, stock
FROM products
WHERE category = 'electronics'
  AND NOT price < 1000;

SELECT name, category, price, stock
FROM products
WHERE category IN ('electronics', 'furniture');

SELECT name, category, price, stock
FROM products
WHERE category = 'electronics'
  OR category = 'furniture';

SELECT name, category, price, stock
FROM products
WHERE NOT category = 'stationery';

SELECT name, category, price, stock
FROM products
WHERE (category = 'electronics' OR category = 'furniture')
  AND price >= 1000
  AND stock >= 10;

SELECT name, category, price, stock
FROM products
WHERE (category = 'electronics' OR category = 'furniture')
  AND price >= 1000
  AND stock >= 10
  AND is_active = TRUE;