CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

ALTER TABLE app.user
    ALTER COLUMN id
    SET DEFAULT gen_random_uuid();

ALTER TABLE app.order
    ALTER COLUMN id
    SET DEFAULT gen_random_uuid();

ALTER TABLE app.course
    ALTER COLUMN id
    SET DEFAULT gen_random_uuid();

ALTER TABLE app.course_progress
    ALTER COLUMN id
    SET DEFAULT gen_random_uuid();

