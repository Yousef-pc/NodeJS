-- Aliases are going to make your query shorter and easier
-- to read.

-- posts.title -> p.title
-- users.name -> u.name

-- we wanna see the posts with the user who has created them
-- and the users who have commented inside those posts:
SELECT 
  p.title AS post_title,
  author.name AS created_by,
  comments.body AS comment,
  commenter.name AS commented_by
FROM posts p
INNER JOIN users AS author
  ON p.user_id = author.id
LEFT JOIN comments
  ON p.id = comments.post_id
LEFT JOIN users AS commenter
  ON comments.user_id = commenter.id
ORDER BY p.title;