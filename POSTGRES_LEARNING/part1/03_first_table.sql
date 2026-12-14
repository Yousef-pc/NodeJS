-- Table is gonna store one type of data.
-- Our table is gonna live inside our schema.

DROP TABLE IF EXISTS basics.students; -- So inside our
-- basics schema we are creating a students table.

CREATE TABLE basics.students(
  id SERIAL PRIMARY KEY, -- These ideas are a unique value.
  -- SERIAL is gonna create an auto incrementing integer.
  -- PRIMARY KEY means that this column uniquely identifies each row.

  name TEXT NOT NULL, -- TEXT = string,
  -- NOT NULL = this column is required
  -- So PostgreS is gonna reject if the name value is not present.

  email TEXT NOT NULL UNIQUE, -- UNIQUE means two students
  -- shouldn't have the same email.

  age INTEGER CHECK(age >= 18),

  created_at TIMESTAMP DEFAULT NOW() -- TIMESTAMP tells
  -- Postgres this column holds a date and time (Year, Month,
  -- Day, Hour, Minute, Second, Microseconds).
  -- DEFAULT means if you don't give it any values,
  -- it would be taken by default.
);

-- insert some data:
INSERT INTO basics.students(name, email, age)
VALUES 
  ('Yousef', 'yousef@gmail.com', 55),
  ('Jack', 'jack@gmail.com', 55),
  ('Bruce', 'bruce@gmail.com', 55);

SELECT * FROM basics.students;