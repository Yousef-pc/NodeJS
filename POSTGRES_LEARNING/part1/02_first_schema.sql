-- A schema is like a folder inside your database. 
-- So by default when you create a new database, 
-- Postgres creates a schema folder in which you have 
-- your default or public schema.

-- db -> schema -> table -> rows
-- So how can we create are own schema?

-- IF NOT EXISTS It's gonna prevent error if the schema
-- is already created. 
CREATE SCHEMA IF NOT EXISTS basics;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- We are gonna write query here in below lines.
-- (A query is any command you send to the database.):

SELECT schema_name
FROM information_schema.schemata -- "information_schema_schemata" is a system view. a system view is gonna give you the information about your database structure. such as checking and seeing how many shcemas are available inside your DB.
ORDER BY schema_name; -- sort them alphabetically 

-- These are the standard Postgres schemas that are created 
-- by default:
-- 1. information_schema -> This is Postgre's standard
-- metadata schema.
-- 2. pg_catalog -> This is Postgre's internal system schema.
-- 3. pg_toast -> This schema is used for large values. 
-- 4. public -> This is the PostgreSQL default schema that
-- would be present in every PostgreSQL database. 