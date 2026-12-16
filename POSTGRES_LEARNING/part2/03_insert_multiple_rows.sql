INSERT INTO products (name, category, price, stock, sku, description)
VALUES
  ('Smartphone Stand', 'electronics', 899.00, 50, 'ELEC-STD-001', 'Adjustable aluminum phone stand'),
  ('LED Desk Lamp', 'furniture', 1999.00, 30, 'FURN-LMP-001', 'Dimmable LED desk lamp with USB port'),
  ('Fountain Pen', 'stationery', 1499.00, 100, 'STAT-FPN-001', 'Classic fountain pen with blue ink');

SELECT name, category, price, stock, sku
FROM products 
WHERE sku IN ('ELEC-STD-001', 'FURN-LMP-001', 'STAT-FPN-001');