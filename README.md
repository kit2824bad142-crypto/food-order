# Premium Car Rental Project (MERN Stack)

A full-stack car rental application built with React, Express, MongoDB, and Tailwind CSS.

## Features
- **Premium UI**: Modern, responsive design with animations.
- **Indian Context**: Prices in INR (₹), popular Indian car models.
- **Booking System**: Mandatory rental duration selection with cost calculation.
- **Admin Features**: Add new cars easily.

## Prerequisites
- Node.js
- MongoDB (Locally installed or Atlas)

## How to Run

### 1. Database Setup
Ensure your local MongoDB is running:
```bash
mongod --dbpath ./mongodb_data --port 27017
```

### 2. Backend Server
Navigate to the `server` folder:
```bash
cd server
npm install
npm run dev
```
The server will start on `http://localhost:5001`.
You can seed the database by visiting: `http://localhost:5001/seed`

### 3. Frontend Client
Navigate to the `client` folder:
```bash
cd client
npm install
npm run dev
```
The application will be available at `http://localhost:5173` (or similar port).

## API Endpoints
- `GET /api/cars`: List all cars
- `POST /api/cars`: Add a new car
- `POST /api/bookings`: Book a car
