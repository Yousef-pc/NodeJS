/* 
So in default you can just use a star to select every column
from a table.
But in production applications you are going to specify
which columns should be queried because suppose you have a 
table with 100 columns, so here returning all of these columns
is not needed, you only need specific columns to be returned.
Or maybe you want specific columns to be queried and some of 
them should remain private. As a result, you always have to
select specific columns that you want to query.
*/

SELECT * FROM products;

SELECT name, category, price, stock
FROM products;

-- alias It's gonna help you understand the output column name
-- much better.
-- AS is gonna create an allias for our output column name.

SELECT 
  name AS product_name,
  category AS product_category,
  price AS selling_price,
  stock AS available_quantity
FROM products;