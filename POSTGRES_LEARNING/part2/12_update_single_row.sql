SELECT name, price, stock, sku
FROM products
WHERE sku = 'ELEC-KEY-001';

UPDATE products
SET price = 1699.00, -- SET is used for setting new data
    stock = 23
WHERE sku = 'ELEC-KEY-001';