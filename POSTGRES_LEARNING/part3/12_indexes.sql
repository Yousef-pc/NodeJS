-- Indexes help Postgres find rows faster.
-- It's like a book index which you are gonna use to find in
-- which page your topic is located instead of reading
-- every page.
-- So indexes inside PostgreSQL are going to help you find
-- rows without checking every row. So it's gonna speed up
-- our query reading process.
-- example: SELECT -> it's gonna speed up this particular process.

SELECT 
  id,
  title,
  status,
  views,
  user_id
FROM posts;

-- /posts?status=published:
SELECT 
  id,
  title,
  status
FROM posts
WHERE status = 'published';
-- So the problem would be that if our database is going to
-- get very large, Postgres has to Check every row and see
-- whether it contains this particular criteria or not.

CREATE INDEX IF NOT EXISTS idx_posts_status
ON posts(status);
-- idx -> index
-- posts -> table name
-- status -> column name

SELECT 
  title,
  status,
  views
FROM posts
WHERE status = 'published'
ORDER BY views DESC;
-- composite index

CREATE INDEX IF NOT EXISTS idx_posts_status_views
ON posts(status, views DESC); -- this is how we can write a composite index

-- /users/:id/posts
-- So this means your backend is gonna return all posts
-- that are written by this particular user:

SELECT 
  title,
  status,
  views
FROM posts
WHERE user_id = (
  SELECT id
  FROM users
  WHERE name = 'Rahul'
)
ORDER BY views DESC;

CREATE INDEX IF NOT EXISTS idx_posts_user_id
ON posts(user_id); -- This is how you can create an index based on finding keys for a table.

-- So the point is that you should see the requirements and based on that you're gonna use indexes.