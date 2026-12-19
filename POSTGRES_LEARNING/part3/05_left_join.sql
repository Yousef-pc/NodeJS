-- Left join keeps all the rows from the left table.
-- If the right side has the matching data, Postgres is going
-- to include that.
-- If it doesn't have any matching data, in that case,
-- Postgres is gonna return null.

-- posts -> left table
-- comments -> right table

-- Because not every post is gonna have comments.

SELECT
  posts.title AS post_title,
  comments.body AS comment_body -- if there's no comments for a specific post, comment_body is gonna be null.
FROM posts
LEFT JOIN comments
  ON posts.id = comments.post_id
ORDER BY posts.title;

-- Here inner join would hide posts that don't have comments.
-- But left join is gonna return that value as null,
-- it is not going to hide that post.