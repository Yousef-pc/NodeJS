INSERT INTO products (name, category, price, stock, sku, description)
  VALUES
    ('Gaming Headset', 'electronics', 2499.00, 25, 'ELEC-HDS-001', 'Surround sound gaming headset with microphone');

SELECT * FROM products WHERE sku = 'ELEC-HDS-001';