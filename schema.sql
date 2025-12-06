-- Database Schema for User Management System
-- Create the user table

CREATE TABLE IF NOT EXISTS user (
    id VARCHAR(255) PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Example insert (commented out - remove comment to insert test data)
-- INSERT INTO user(id, username, email, password) 
-- VALUES ("121", "aadi", "aaditya@gmail.com", "aadi@1234");