/*create database*/ 
CREATE DATABASE kilikawi_db;

/*create users table*/ 
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL
);

/*create sensorlogs table*/ 
CREATE TABLE sensor_logs (
    id SERIAL PRIMARY KEY,
    tool VARCHAR(50),
    battery INT,
    power INT,
    throttle_mode VARCHAR(20),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

/*insert data to users table*/ 
INSERT INTO users(email,password)
VALUES ('admin@kilikawi.com','123456');

/*insert data to sensorlogs table*/ 
INSERT INTO sensor_logs(tool,battery,power,throttle_mode)
VALUES
('Sheller',84,220,'Forward'),
('Tiller',76,260,'Neutral');