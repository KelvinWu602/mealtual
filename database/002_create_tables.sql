CREATE SCHEMA app;
--创建新的表格

CREATE TABLE app.Order (
    OrderID int,
    Donator_id int,
    Receiver_id int,
    Open_date date,
    Address text,
    Image_url text,
    Description varchar(255),
    Status varchar(50),
    Doantor_location varchar(100),
    Receiver_location varchar(100),
    Receiver_last_update date
);
--创建用户表格

CREATE TYPE Role_user_type as ENUM('Donator', 'Receiver');

CREATE TABLE app.User (
    UserID int,
    User_name varchar(60),
    Email varchar(100),
    Password varchar(25),
    Phone_number varchar(8),
    Location varchar(100),
    User_type Role_user_type
);

--创建课程表格

CREATE TABLE app.Course (
    Course_id int,
    name varchar(100),
    User_id int,
    Completed Boolean,
    Description text,
    Instructor varchar(60),
    Html_text text
);