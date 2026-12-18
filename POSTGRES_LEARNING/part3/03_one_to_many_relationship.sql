-- One parent row can have many child rows.
-- For example, one user can write many posts. As a result,
-- we're gonna have many rows for our posts table, which their
-- foreign key is gonna point to only one primary key of
-- the parent table (users) rows.

-- users.id -> original user id
-- posts.user_id stores that original user id inside the
-- posts table. (references to the original user id, takes it
-- from there and saves it inside the user_id column.)

-- So if you need to collect all the posts with the name of
-- the users who have created those posts, You are going to
-- use the user_id column that you have saved inside the posts
-- table. to find the user's name from the users table through
-- that user_id which was referenced and saved from the
-- users.id. So this is how "relationships" work.

-- show all posts with their authors (in below example,
-- we use JOINs, which we haven't learned yet.):
SELECT
  users.name AS author_name,
  posts.title AS post_title,
  posts.status
FROM users
INNER JOIN posts
  ON users.id = posts.user_id
ORDER BY users.name, posts.title;