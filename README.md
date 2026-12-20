# Smart Parking Lot Management System

A backend application built with **Node.js, Express.js, and MongoDB** to manage parking lots, parking floors, parking spots, vehicles, parking tickets, and parking fees.

The system supports automated parking spot allocation, vehicle check-in/check-out, parking availability tracking, and fee calculation.

## Table of Contents

1. [Features](#features)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Installation and Setup](#installation-and-setup)
5. [Environment Variables](#environment-variables)
6. [API Reference](#api-reference)
7. [Parking Workflow](#parking-workflow)
8. [Database Models](#database-models)
9. [Business Rules](#business-rules)
10. [Error Handling](#error-handling)
11. [Testing](#testing)
12. [Future Improvements](#future-improvements)

## Features

### 1. Parking Lot Management

- Create and manage parking lots.
- Store parking lot location and address.
- Configure operating hours.
- Track total and available parking spots.
- Activate or deactivate parking facilities.

### 2. Parking Floor Management

- Create multiple floors within a parking lot.
- Assign unique floor numbers within each parking lot.
- Retrieve floors by parking lot.
- Manage floor information.

### 3. Parking Spot Management

- Create individual parking spots.
- Support bulk parking spot creation.
- Support different vehicle categories:
  - Motorcycle
  - Car
  - Bus
- Manage parking spot statuses:
  - AVAILABLE
  - OCCUPIED
  - MAINTENANCE
- Filter spots based on parking lot, floor, vehicle type, and status.

### 4. Vehicle Management

- Register vehicles.
- Store vehicle registration numbers and vehicle types.
- Retrieve vehicle information.
- Prevent duplicate vehicle registrations.

### 5. Parking Operations

- Automatically allocate suitable parking spots.
- Generate unique parking tickets.
- Record vehicle check-in and check-out.
- Calculate parking duration.
- Prevent multiple active parking sessions for the same vehicle.
- Release parking spots after checkout.

### 6. Fee Management

- Configure vehicle-specific parking rates.
- Support hourly and daily rates.
- Configure grace periods.
- Calculate parking charges based on parking duration.

## Technology Stack

| Technology | Purpose                         |
| ---------- | ------------------------------- |
| Node.js    | JavaScript runtime              |
| Express.js | Backend framework               |
| MongoDB    | Database                        |
| Mongoose   | MongoDB object modeling         |
| Joi        | Request validation              |
| dotenv     | Environment variable management |
| Nodemon    | Development server              |

## Project Structure

```text
smart-parking-lots-system/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   └── validateRequest.js
│   │
│   ├── modules/
│   │   ├── parking-lot/
│   │   │   ├── parkingLot.model.js
│   │   │   ├── parkingLot.validation.js
│   │   │   ├── parkingLot.service.js
│   │   │   ├── parkingLot.controller.js
│   │   │   └── parkingLot.routes.js
│   │   │
│   │   ├── parking-floor/
│   │   ├── parking-spot/
│   │   ├── vehicle/
│   │   ├── parking-ticket/
│   │   └── fee/
│   │
│   ├── routes/
│   │   └── index.js
│   │
│   ├── utils/
│   │   ├── asyncHandler.js
│   │   ├── calculateDuration.js
│   │   ├── createError.js
│   │   └── generateTicket.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

Each module follows a modular architecture with separate responsibilities:

| Layer      | Responsibility                                  |
| ---------- | ----------------------------------------------- |
| Model      | Defines MongoDB schemas and indexes             |
| Validation | Validates incoming request data                 |
| Service    | Contains business logic and database operations |
| Controller | Handles HTTP requests and responses             |
| Routes     | Defines API endpoints                           |

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Postman

### Step 1: Clone the repository

```bash
git clone https://github.com/rajivk5/smart-parking-lots-system.git

cd smart-parking-lots-system
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Configure environment variables

Create a `.env` file in the project root.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
```

Replace the MongoDB URI with your actual database connection string.

### Step 4: Start the application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will run at:

```text
http://localhost:3000
```

## Environment Variables

| Variable  | Description               |
| --------- | ------------------------- |
| PORT      | Application server port   |
| MONGO_URI | MongoDB connection string |
| NODE_ENV  | Application environment   |

Never commit your actual `.env` file or database credentials to GitHub.

## API Reference

**Base URL**

```text
http://localhost:3000/api/v1
```

### 1. Parking Lot APIs

| Method | Endpoint            | Description           |
| ------ | ------------------- | --------------------- |
| POST   | `/parking-lots`     | Create parking lot    |
| GET    | `/parking-lots`     | Get all parking lots  |
| GET    | `/parking-lots/:id` | Get parking lot by ID |
| PATCH  | `/parking-lots/:id` | Update parking lot    |

### 2. Parking Floor APIs

| Method | Endpoint                           | Description                  |
| ------ | ---------------------------------- | ---------------------------- |
| POST   | `/parking-floors`                  | Create parking floor         |
| GET    | `/parking-floors`                  | Get all parking floors       |
| GET    | `/parking-floors?parkingLotId=:id` | Filter floors by parking lot |
| GET    | `/parking-floors/:id`              | Get parking floor by ID      |

### 3. Parking Spot APIs

| Method | Endpoint                      | Description                   |
| ------ | ----------------------------- | ----------------------------- |
| POST   | `/parking-spots`              | Create parking spot           |
| POST   | `/parking-spots/bulk`         | Create multiple parking spots |
| GET    | `/parking-spots`              | Get parking spots             |
| GET    | `/parking-spots/availability` | Get available parking spots   |
| PATCH  | `/parking-spots/:id`          | Update parking spot           |

### 4. Vehicle APIs

| Method | Endpoint        | Description       |
| ------ | --------------- | ----------------- |
| POST   | `/vehicles`     | Register vehicle  |
| GET    | `/vehicles`     | Get all vehicles  |
| GET    | `/vehicles/:id` | Get vehicle by ID |

### 5. Parking Operations APIs

| Method | Endpoint                         | Description                 |
| ------ | -------------------------------- | --------------------------- |
| POST   | `/parking/check-in`              | Check in a vehicle          |
| POST   | `/parking/check-out`             | Check out a vehicle         |
| GET    | `/parking/tickets`               | Get all parking tickets     |
| GET    | `/parking/tickets/:ticketNumber` | Get ticket by ticket number |

### 6. Fee Configuration APIs

| Method | Endpoint | Description                        |
| ------ | -------- | ---------------------------------- |
| GET    | `/fees`  | Get fee configurations             |
| PUT    | `/fees`  | Create or update fee configuration |

## Parking Workflow

The application follows this parking lifecycle:

```text
       Vehicle Arrives
              |
              v
        Vehicle Check-In
              |
              v
       Validate Vehicle
              |
              v
   Find Available Parking Spot
              |
              v
      Allocate Parking Spot
              |
              v
      Generate Parking Ticket
              |
              v
        Vehicle Parked
              |
              v
       Vehicle Check-Out
              |
              v
      Calculate Parking Fee
              |
              v
      Complete Parking Ticket
              |
              v
       Release Parking Spot
              |
              v
   Update Available Spot Count
```

## Database Models

The application uses the following MongoDB collections:

| Model            | Responsibility                             |
| ---------------- | ------------------------------------------ |
| ParkingLot       | Stores parking facility information        |
| ParkingFloor     | Stores floor information                   |
| ParkingSpot      | Stores individual parking spot details     |
| Vehicle          | Stores registered vehicle information      |
| ParkingTicket    | Stores parking sessions and ticket details |
| FeeConfiguration | Stores vehicle-specific parking rates      |

### Database Relationships

```text
ParkingLot
    |
    └── ParkingFloor
            |
            └── ParkingSpot

Vehicle
    |
    └── ParkingTicket
            |
            └── ParkingSpot

FeeConfiguration
    |
    └── Vehicle Type
```

## Business Rules

### Parking Spot Allocation

- A vehicle can only be assigned a compatible parking spot.
- Only AVAILABLE spots can be allocated.
- OCCUPIED and MAINTENANCE spots cannot be allocated.
- A vehicle cannot have multiple active parking tickets.

### Parking Check-In

- Validate the vehicle information.
- Find a suitable available parking spot.
- Reserve the parking spot.
- Generate a unique parking ticket.
- Update parking availability.

### Parking Check-Out

- Find the active parking ticket.
- Calculate the parking duration.
- Calculate the applicable parking fee.
- Complete the parking ticket.
- Release the allocated parking spot.
- Update parking availability.

### Parking Spot Status

| Status      | Description                            |
| ----------- | -------------------------------------- |
| AVAILABLE   | Spot is available for allocation       |
| OCCUPIED    | Spot is currently occupied             |
| MAINTENANCE | Spot is unavailable due to maintenance |

## Error Handling

The application uses centralized error handling and Joi request validation.

Common HTTP status codes:

| Status Code | Description                         |
| ----------- | ----------------------------------- |
| 200         | Request successful                  |
| 201         | Resource created successfully       |
| 400         | Validation error or invalid request |
| 404         | Resource not found                  |
| 409         | Duplicate or conflicting resource   |
| 500         | Internal server error               |

## Important Implementation Details

- Atomic database updates are used during parking spot allocation.
- MongoDB transactions are used for check-in and check-out operations.
- Unique indexes help prevent duplicate active parking sessions.
- Parking availability is synchronized with parking spot records.
- Joi validates incoming request payloads.
- Business logic is separated from controllers using service modules.

**MongoDB requirement:** Multi-document transactions require MongoDB Atlas or a local MongoDB replica set. A standalone MongoDB server does not support these transactions.

**Payment note:** Payment is currently simulated. The system marks the ticket as paid during successful checkout. No external payment gateway is integrated.

## Testing

Use Postman to test the API endpoints.

Recommended testing sequence:

1. Create a parking lot.
2. Create parking floors.
3. Create parking spots.
4. Configure parking fees.
5. Register vehicles.
6. Check in a vehicle.
7. Retrieve the generated parking ticket.
8. Check out the vehicle.
9. Verify the parking spot is available again.
10. Verify the parking lot availability count.

Additional test cases:

- Missing required fields.
- Invalid MongoDB IDs.
- Duplicate parking lot codes.
- Duplicate floor numbers.
- Duplicate parking spot numbers.
- Vehicle type mismatch.
- No available parking spots.
- Repeated vehicle check-in.
- Checkout without an active ticket.

## Future Improvements

- User authentication and role-based authorization.
- Online payment gateway integration.
- Automated unit and integration testing.
- Real-time parking availability using WebSockets.
- Pagination and advanced filtering.
- Parking reservation functionality.
- Admin dashboard and reporting.
- Deployment and production monitoring.

## Project Status

The project includes the core parking management modules and parking check-in/check-out functionality.

API testing and further improvements are being carried out incrementally.

---

**Built with Node.js, Express.js, and MongoDB.**
