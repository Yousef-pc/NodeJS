-- Multiple SQL statements run as one safe unit.
-- So it means either everything is gonna succeed or it's
-- gonna be cancelled.

-- placing an order
-- reduce the stock count of that particular product
-- creating payment records
-- transferring money
-- creating user records with related profile data
-- So multiple database changes must succeed togheter.

BEGIN; -- BEGIN starts a transaction. But this, by default, doesn't save the changes. For that, we need to use COMMET
UPDATE posts
SET status = 'published'
WHERE title = 'Indexes for Beginners'
  AND status = 'draft';

UPDATE posts
SET views = views * 2
WHERE title = 'Indexes for Beginners'
  AND status = 'published';

SELECT title, status, views
FROM posts
WHERE title = 'Indexes for Beginners';
COMMIT; -- it's gonna save the transaction permanently after succeeding.
