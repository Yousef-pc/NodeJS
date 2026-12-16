SELECT name, price
FROM products
ORDER BY price ASC; -- ASC means Ascending

SELECT name, price
FROM products
ORDER BY price DESC; -- DESC means Descending

SELECT name, category ,price
FROM products
ORDER BY category ASC, price DESC;

SELECT name, category ,price
FROM products
ORDER BY price DESC, category ASC;