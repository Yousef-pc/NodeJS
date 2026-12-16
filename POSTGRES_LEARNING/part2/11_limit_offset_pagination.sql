-- limit -> It means how many rows we wanna return.
-- offset -> It means how many rows we wanna skip.

SELECT name, price
FROM products
ORDER BY price ASC
LIMIT 5;

SELECT name, price
FROM products
ORDER BY price DESC
LIMIT 5;

SELECT name, price
FROM products
ORDER BY price DESC
LIMIT 5 OFFSET 5; -- page 2 of products

SELECT name, price
FROM products
ORDER BY price DESC
LIMIT 5 OFFSET 10; -- page 3 of products

SELECT name, price
FROM products
ORDER BY price DESC
LIMIT 5 OFFSET 15; -- page 4 of products