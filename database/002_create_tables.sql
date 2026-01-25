CREATE SCHEMA app;
--创建用户表格

CREATE TYPE app.user_role_type as ENUM('donator', 'receiver');

CREATE TABLE app.user (
    id uuid primary key,
    username varchar(255) NOT NULL,
    "password" varchar(256) NOT NULL,
    "role" app.user_role_type NOT NULL
);

--创建新的表格

CREATE TABLE app.order (
    id uuid primary key,
    donator_id uuid references app.user(id),
    receiver_id uuid,
    open_time timestamp with time zone NOT NULL,
    "address" text NOT NULL, -- 有可能是假地址
    image_url text,
    "description" varchar(255),
    "status" varchar(10) NOT NULL,
    donator_location_longitude float NOT NULL, -- 經度
    donator_location_latitude float NOT NULL,  -- 緯度
    receiver_location_longitude float ,-- 經度
    receiver_location_latitude float, -- 緯度
    receiver_last_update timestamp with time zone
);


--创建课程表格

CREATE TABLE app.course (
    id uuid primary key,
    "name" varchar(100) NOT NULL,
    "description" text NOT NULL,
    html_text text NOT NULL
);

CREATE TABLE app.course_progress (
    id uuid primary key,
    user_id uuid references app.user(id),
    course_id uuid references app.course(id),
    completed boolean DEFAULT false 
);