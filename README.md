# Kilikawi Smart Dashboard

A web-based IoT dashboard for monitoring an electric tiller system powered by an ESP32.

The system collects operational data from the machine, stores it in a PostgreSQL database through a Node.js backend, and visualizes it in a browser dashboard.

## Project Overview

This dashboard monitors:

* Tool attachment currently connected
* Battery level
* Power consumption
* Power usage history
* Throttle mode:

  * Forward
  * Reverse
  * Neutral

Supported tools:

* Sheller
* Tiller
* Chaff Cutter

## System Architecture

```text
Sensors
   ↓
ESP32
   ↓ HTTP POST
Node.js / Express API
   ↓
PostgreSQL Database
   ↓
HTML/CSS/JS Dashboard
```

### Data Flow

1. Sensors connected to the ESP32 collect machine data.
2. ESP32 connects to Wi-Fi.
3. ESP32 sends JSON data to backend API.
4. Node.js receives data and stores it in PostgreSQL.
5. Frontend fetches latest data from backend.
6. Dashboard updates automatically.

---

## Folder Structure

```text
kilikawi-dashboard-v2/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   └── routes/
│       └── sensorRoutes.js
│
├── frontend/
│   ├── login.html
│   ├── dashboard.html
│   ├── css/
│   │   ├── login.css
│   │   └── dashboard.css
│   └── js/
│       ├── login.js
│       └── dashboard.js
│
└── database/
    └── schema.sql
```

---

## Tech Stack

### Frontend

* HTML
* CSS
* JavaScript
* Chart.js

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL

### Hardware

* ESP32

---

## Database Setup

Create database:

```sql
CREATE DATABASE kilikawi_db;
```

Create tables:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL
);
```

```sql
CREATE TABLE sensor_logs (
    id SERIAL PRIMARY KEY,
    tool VARCHAR(50),
    battery INT,
    power INT,
    throttle_mode VARCHAR(20),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Insert test user:

```sql
INSERT INTO users(email,password)
VALUES('admin@kilikawi.com','123456');
```

---

## Backend Setup

Navigate to backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install express pg cors body-parser
```

Run server:

```bash
node server.js
```

Expected output:

```bash
Server running on port 3000
```

---

## Frontend Setup

Open frontend using Live Server.

Open:

```text
frontend/login.html
```

Login credentials:

```text
Email: admin@kilikawi.com
Password: 123456
```

---

## API Endpoints

### Login

```http
POST /api/login
```

Body:

```json
{
  "email": "admin@kilikawi.com",
  "password": "123456"
}
```

### Get latest sensor data

```http
GET /api/latest
```

Returns:

```json
{
  "tool": "Sheller",
  "battery": 84,
  "power": 220,
  "throttle_mode": "Forward"
}
```

---

### Get sensor history

```http
GET /api/history
```

Returns all historical logs.

---

### Receive ESP data

```http
POST /api/data
```

Example body:

```json
{
  "tool": "Tiller",
  "battery": 75,
  "power": 250,
  "throttle_mode": "Reverse"
}
```

---

## ESP32 Connection

ESP32 sends JSON data via Wi-Fi.

Example:

```cpp
String jsonData = R"({
  "tool":"Sheller",
  "battery":78,
  "power":245,
  "throttle_mode":"Forward"
})";
```

POST target:

```text
http://YOUR_PC_IP:3000/api/data
```

Replace:

```text
YOUR_PC_IP
```

with your computer’s IPv4 address.

Example:

```text
http://192.168.1.15:3000/api/data
```

---

## Hardware Connections

Example sensor mapping:

### Battery sensor

* Analog voltage sensor → ESP32 ADC pin

### Current sensor

* ACS712 or INA219 → ESP32

### Tool detection

* GPIO inputs or RFID/tool switch

### Throttle selector

* 3-position switch:

  * Forward
  * Neutral
  * Reverse

Connected to digital GPIO pins.

---

## Dashboard Features

* Login authentication
* Live battery display
* Live power monitoring
* Tool tracking
* Throttle mode indication
* Power history charts
* CSV report downloads
* Sidebar navigation

---

## Testing Without ESP32

Insert sample data manually:

```sql
INSERT INTO sensor_logs(tool,battery,power,throttle_mode)
VALUES
('Sheller',84,220,'Forward');
```

Dashboard updates automatically.

---

## Future Improvements

* JWT authentication
* Password hashing
* MQTT support
* Cloud deployment
* Mobile responsive UI
* Alerts for low battery

---

## Authors

#Team Retrofit
# Kelvin Asiago
