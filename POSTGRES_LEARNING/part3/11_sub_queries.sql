-- Here we are running one query inside another query.
-- Postgres is going to run the inner query first and then
-- it's gonna run the outer query.

-- Which posts are performing better than average?:
SELECT
  title,
  status,
  views
FROM posts
WHERE views > (
  SELECT
    AVG(views)
  from posts
)
ORDER BY views DESC;