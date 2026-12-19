-- Aggregate functions are used for calculating one result
-- from many rows. aggregate functions such as:

-- 1. COUNT() -> number of rows
-- 2. SUM() -> total value
-- 3. AVG() -> average value
-- 4. MIN -> min/least value 
-- 5. MAX -> max/largest value

-- admin dashboard, reports, analytics, admin panels
-- The above example is use cases of aggregate functions.

SELECT
  COUNT(*) AS total_posts, -- We are going to read every row inside that table using this function.
  COUNT(*) FILTER (WHERE posts.status = 'published') AS published_posts, -- USING FILTER We can apply the filters for the aggregate function.
  SUM(views) AS total_views, -- So here you define the column that you want to reference for calculating all of them from the table.
  AVG(views) AS average_views,
  MIN(views) AS lowest_views,
  MAX(views) AS highest_views
FROM posts;