-- Foreign key is a column that is going to point to another table's primary key column.
-- users.id - parent key
-- posts.user_id - foreign key
-- so every post you create must belong to an existing user.

SELECT id, name
FROM users;

SELECT id, user_id, title
FROM posts;