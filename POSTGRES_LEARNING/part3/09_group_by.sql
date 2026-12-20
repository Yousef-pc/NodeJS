-- Group by creates groups of rows.
-- WHERE -> Filters normal rows before grouping.
-- HAVING -> Filters groups after grouping.
-- We're gonna use HAVING when the condition depends on
-- aggregate functions.

-- Find authors who have written atleast 2 posts:
-- So here we kinda have to use aggregate functions.
SELECT 
  u.name AS user_name,
  COUNT(p.id) AS total_posts,
  SUM(p.views) AS total_views
FROM users u
LEFT JOIN posts p
  ON u.id = p.user_id
GROUP BY u.id, u.name -- creates one group for each user.
HAVING COUNT(p.id) >= 2
ORDER BY total_posts DESC;