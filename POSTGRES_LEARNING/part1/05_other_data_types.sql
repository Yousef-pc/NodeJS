DROP TABLE IF EXISTS basics.app_events;

CREATE TABLE basics.app_events (
  -- This time we are going to create our ID as a UUID:
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  event_name TEXT NOT NULL,

  -- JSONB -> this is gonna store your data in a binay optimized format
  metadata JSONB DEFAULT '{}'::jsonb,

  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO basics.app_events (event_name, metadata)
VALUES 
  ('sign-up', '{"browser": "chrome"}'),
  ('sign-in', '{"browser": "firefox", "user": "yousef"}');

SELECT * FROM basics.app_events;

SELECT * FROM basics.app_events
WHERE event_name = 'sign-up';

SELECT 
  event_name,
  metadata ->> 'browser' AS browser
FROM basics.app_events
WHERE metadata ? 'browser';