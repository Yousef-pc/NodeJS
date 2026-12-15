-- What are the things that can become difficult if you
-- don't have any primary keys?
-- If you don't have primary keys, it would be difficult
-- for you to delete, update or do any kind of reference or
-- connecting a route to a route in a different table.
-- So there should be something unique in each row that helps
-- you to identify that row. Primary keys are going to 
--do this for us.

DROP TABLE IF EXISTS basics.sales;

CREATE TABLE basics.sales (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO basics.sales (title, price)
  VALUES 
    ('sale 1', 200),
    ('sale 2', 500);

SELECT * FROM basics.sales;

SELECT * FROM basics.sales
  WHERE id = 2;

/*
The below example isn't gonna work. because Primary Key is
unique by default.
INSERT INTO basics.sales (id, title, price)
  VALUES 
    (1, 'duplicate id', 200);
*/