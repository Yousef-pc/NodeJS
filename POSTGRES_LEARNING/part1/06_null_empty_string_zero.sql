-- 1. null = unknwon/missing value.
-- 2. empty string = known string value, but it contains
-- no characters.
-- 3. zero = actual numeric value of zero.

DROP TABLE IF EXISTS basics.value_examples;

CREATE TABLE basics.value_examples (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nickname TEXT,
  bio TEXT,
  score INTEGER
);

INSERT INTO basics.value_examples (nickname, bio, score)
VALUES
  (null, 'learning postgreSQL', 96), -- nickname is null
  ('', 'emppty nickname', 95), -- nickname is empty string
  ('Yousef', '', 0), -- This means the score is zero. It's not the same as being missing.
  ('Bruce', null, null);

SELECT * FROM basics.value_examples;

SELECT * FROM basics.value_examples
WHERE nickname IS NULL;

SELECT * FROM basics.value_examples
WHERE nickname = '';

SELECT * FROM basics.value_examples
WHERE nickname IS NOT NULL;

SELECT * FROM basics.value_examples
WHERE score = 0;