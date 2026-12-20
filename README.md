# Smart Parking Lot Management System

A backend application built with **Node.js, Express.js, and MongoDB** to manage parking lots, floors, parking spots, vehicles, parking tickets, and parking fees.

The system automatically allocates suitable parking spots, tracks availability, manages vehicle check-in and check-out, and calculates parking charges.

## 1. Features

### Parking Lot Management
- Create and manage parking lots.
- Store parking lot location and operating hours.
- Track total and available parking spots.
- Activate or deactivate parking lots.

### Parking Floor Management
- Create floors within a parking lot.
- Prevent duplicate floor numbers within the same parking lot.
- Retrieve floors by parking lot.

### Parking Spot Management
- Create individual parking spots.
- Create multiple spots using bulk operations.
- Support different vehicle categories:
  - Motorcycle
  - Car
  - Bus
- Track spot status:
  - Available
  - Occupied
  - Maintenance
- Filter spots by parking lot, floor, vehicle type, and status.

### Vehicle Management
- Register vehicles.
- Store vehicle registration numbers and vehicle types.
- Retrieve vehicle information.

### Parking Operations
- Automatically allocate an available spot during check-in.
- Generate a unique parking ticket.
- Prevent multiple active parking tickets for the same vehicle.
- Release parking spots during check-out.
- Calculate parking duration and applicable fees.

### Fee Management
- Configure hourly and daily parking rates.
- Configure grace periods.
- Calculate parking charges based on vehicle type.
- Apply daily rate limits.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| Joi | Request validation |
| dotenv | Environment configuration |
| Nodemon | Development server |

## 3. Project Structure

```text
smart-parking-system/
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
├── .gitignore
├── package.json
└── README.md
```

## 4. Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Postman

### Step 1: Clone the repository

```bash
git clone <repository-url>
cd smart-parking-system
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

Replace the MongoDB connection string with your actual database URI.

### Step 4: Start the application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Server:

```text
http://localhost:3000
```

## 5. API Documentation

Base URL:

```text
http://localhost:3000/api/v1
```

### 5.1 Parking Lot APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/parking-lots` | Create parking lot |
| GET | `/parking-lots` | Get all parking lots |
| GET | `/parking-lots/:id` | Get parking lot by ID |
| PATCH | `/parking-lots/:id` | Update parking lot |

### 5.2 Parking Floor APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/parking-floors` | Create parking floor |
| GET | `/parking-floors` | Get all parking floors |
| GET | `/parking-floors?parkingLotId=:id` | Filter floors by parking lot |
| GET | `/parking-floors/:id` | Get floor by ID |

### 5.3 Parking Spot APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/parking-spots` | Create parking spot |
| POST | `/parking-spots/bulk` | Create multiple parking spots |
| GET | `/parking-spots` | Get parking spots |
| GET | `/parking-spots/availability` | Get available spots |
| PATCH | `/parking-spots/:id` | Update parking spot |

### 5.4 Vehicle APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/vehicles` | Register vehicle |
| GET | `/vehicles` | Get all vehicles |
| GET | `/vehicles/:id` | Get vehicle by ID |

### 5.5 Parking Operations APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/parking/check-in` | Check in a vehicle |
| POST | `/parking/check-out` | Check out a vehicle |
| GET | `/parking/tickets` | Get all parking tickets |
| GET | `/parking/tickets/:ticketNumber` | Get ticket by ticket number |

### 5.6 Fee Configuration APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/fees` | Get fee configurations |
| PUT | `/fees` | Create or update fee configuration |

## 6. Parking Workflow

The application follows this basic parking workflow:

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

## 7. Database Models

The application uses the following MongoDB collections:

| Model | Responsibility |
|---|---|
| ParkingLot | Stores parking lot information |
| ParkingFloor | Stores floor information |
| ParkingSpot | Stores individual parking spots |
| Vehicle | Stores registered vehicle information |
| ParkingTicket | Stores parking sessions and ticket details |
| FeeConfiguration | Stores vehicle-wise parking rates |

### Relationships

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

## 8. Parking Spot Status

| Status | Description |
|---|---|
| AVAILABLE | Spot is available for allocation |
| OCCUPIED | Spot is currently occupied |
| MAINTENANCE | Spot is unavailable due to maintenance |

## 9. Fee Calculation

Parking fees are calculated using the configured rates for each vehicle type.

The calculation considers:

- Parking duration.
- Hourly rate.
- Daily rate.
- Grace period.
- Daily rate limit.

The fee configuration can be updated without changing the parking operation logic.

**Note:** Payment is currently simulated. The system marks the ticket as paid during successful check-out; no external payment gateway is integrated.

## 10. Error Handling and Validation

The application uses centralized error handling and Joi request validation.

Common HTTP status codes:

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Validation error |
| 404 | Resource not found |
| 409 | Duplicate or conflicting resource |
| 500 | Internal server error |

## 11. Important Implementation Details

- Parking spot allocation uses atomic database updates to avoid allocating the same spot to multiple vehicles.
- MongoDB transactions are used for check-in and check-out operations.
- Partial unique indexes help prevent multiple active tickets for the same vehicle or parking spot.
- Available parking counts are synchronized with parking spot records.
- Request payloads are validated before reaching service logic.

**MongoDB requirement:** Multi-document transactions require MongoDB Atlas or a local MongoDB replica set. A standalone MongoDB server does not support these transactions.

## 12. Testing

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
10. Verify the parking lot's available spot count.

Also test invalid payloads, duplicate records, unavailable spots, and repeated check-in requests.

## 13. Future Improvements

- User authentication and role-based authorization.
- Online payment gateway integration.
- Automated unit and integration tests.
- Real-time parking availability using WebSockets.
- Pagination and advanced filtering.
- Parking reservation functionality.
- Admin dashboard and reporting.
- Deployment and production monitoring.

## 14. Project Status

The backend provides the core parking management modules and parking check-in/check-out workflow.

Further testing and production-level improvements can be added as the project evolves.

---

**Built with Node.js, Express.js, and MongoDB.**