CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  email VARCHAR(255) UNIQUE NOT NULL,

  password_hash TEXT, -- we keep this as nullable because a user can create account using google.

  google_id VARCHAR(255) UNIQUE,

  role VARCHAR(20) NOT NULL DEFAULT 'USER'
    CHECK(role IN ('USER', 'ADMIN')),
  
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),

  updated_at TIMESTAMP NOT NULL DEFAULT NOW
)