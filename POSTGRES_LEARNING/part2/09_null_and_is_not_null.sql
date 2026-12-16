-- null -> missing/unknown values
-- If you want to check if a value is null or not,
-- using "value = null" won't work. The correct method
-- is to do:
-- IS NULL
-- IS NOT NULL

SELECT name, category, price, description
FROM products
WHERE description IS NULL;

SELECT name, category, price, description
FROM products
WHERE description IS NOT NULL;

SELECT name, category, price, description
FROM products
WHERE is_active = TRUE
  AND description IS NULL;