-- Count distinct is gonna count unique values.\
-- When is this useful?
-- how many unique posts are connected to each tag

SELECT 
  t.name AS tag_name,
  COUNT(DISTINCT p.id) AS total_unique_posts
FROM tags t
LEFT JOIN post_tags
  ON post_tags.tag_id = t.id
LEFT JOIN posts p
  ON post_tags.post_id = p.id
GROUP BY t.id, t.name
ORDER BY total_unique_posts DESC, t.name;