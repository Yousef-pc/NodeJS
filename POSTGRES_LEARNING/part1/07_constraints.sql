--  We have different column constraints:
-- NOT NULL, UNIQUE, DEFAULT, CHECK, ...
-- All of these are database rules. 
-- It is very powerful because it protects your database
-- so that users cannot post wrong data into your database.
-- You should have database constraints even if you have
-- backend validation, because database constraints are
-- stronger compared to back-end validation. 
-- api call, script, developer being inside DB ->
-- If we have database level constraints, then none of these
-- are able to write wrong data to database.

DROP TABLE IF EXISTS basics.accounts;

CREATE TABLE basics.accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  is_active BOOLEAN DEFAULT true,
  age INTEGER CHECK (age >= 18),
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO basics.accounts(full_name, email, age)
VALUES 
  ('Yousef', 'yousef@gmail.com', 19),
  ('Jack', 'jack@gmail.com', 18),
  ('Bruce', 'bruce@gmail.com', 25);

SELECT * FROM basics.accounts;