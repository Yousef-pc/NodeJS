-- So here one post can have many tags,
-- and one tag can belong to many posts.

-- posts.id = post_tags.post_id
-- tags.id = post_tags.tag_id

-- lets query every post with its tags:
SELECT
  posts.title AS post_title,
  tags.name AS tag_name
FROM posts
LEFT JOIN post_tags
  ON posts.id = post_tags.post_id
LEFT JOIN tags
  ON post_tags.tag_id = tags.id
ORDER BY posts.title, tags.name;