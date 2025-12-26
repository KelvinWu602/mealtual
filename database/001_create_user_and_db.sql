-- to be executed in any database
CREATE ROLE mealtual_admin LOGIN PASSWORD 'temp';
CREATE DATABASE mealtual WITH OWNER mealtual_admin;