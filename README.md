# Smart Parking Lot Management System

## 1. Project Overview

The **Smart Parking Lot Management System** is a backend application designed to manage parking operations in a multi-floor parking facility.

The system automatically assigns parking spots to incoming vehicles based on their type and the availability of suitable parking spaces. It tracks vehicle entry and exit times, calculates parking fees, and maintains real-time parking availability.

The primary goal is to create an efficient, scalable, and concurrency-safe parking management system.

## 2. Objectives

- Automatically allocate parking spots based on vehicle type and spot availability.
- Manage vehicle check-in and check-out operations.
- Track parking duration for every vehicle.
- Calculate parking fees based on vehicle type and duration.
- Maintain real-time parking availability.
- Prevent multiple vehicles from occupying the same parking spot.
- Support multiple floors and different parking spot categories.
- Handle concurrent entry and exit requests safely.

## 3. Functional Requirements

### 3.1 Parking Spot Allocation

- Automatically assign an available parking spot when a vehicle enters.
- Support different vehicle categories:
  - Motorcycle
  - Car
  - Bus
- Allocate spots according to vehicle compatibility.
- Prefer suitable spots based on availability and allocation strategy.
- Return an appropriate response when no suitable spot is available.

### 3.2 Vehicle Check-In

- Register vehicle details.
- Generate a unique parking ticket.
- Record the vehicle's entry timestamp.
- Allocate an available parking spot.
- Mark the assigned parking spot as occupied.

### 3.3 Vehicle Check-Out

- Identify the active parking transaction using the ticket ID or vehicle number.
- Record the exit timestamp.
- Calculate the total parking duration.
- Calculate the applicable parking fee.
- Release the occupied parking spot.
- Mark the parking transaction as completed.

### 3.4 Parking Fee Calculation

Parking fees depend on:

- Vehicle type.
- Total parking duration.
- Applicable hourly or daily rates.
- Parking fee configuration.

### 3.5 Real-Time Availability

- Maintain the current status of every parking spot.
- Update availability immediately after successful check-in and check-out.
- Provide floor-wise and vehicle-type-wise availability.

## 4. Non-Functional Requirements

- **Scalability:** Support multiple floors and thousands of parking spots.
- **Performance:** Minimize the time required for parking spot allocation.
- **Reliability:** Prevent inconsistent parking transactions.
- **Concurrency:** Handle simultaneous vehicle entry and exit requests.
- **Maintainability:** Follow modular architecture and separation of concerns.
- **Data Integrity:** Ensure a parking spot cannot be assigned to multiple active vehicles.
- **Security:** Validate requests and protect administrative operations.

## 5. System Architecture

The application follows a layered architecture.

```text
                Client / Entry Gate
                        |
                        v
                  API Gateway
                        |
                        v
                 Route / Controller
                        |
                        v
                   Service Layer
                        |
          +-------------+-------------+
          |             |             |
          v             v             v
     Vehicle       Parking Spot    Payment /
     Service       Service         Fee Service
          |             |             |
          +-------------+-------------+
                        |
                        v
                   Repository Layer
                        |
                        v
                     Database
```

### Architecture Responsibilities

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints |
| Controllers | Handle HTTP requests and responses |
| Services | Implement business logic |
| Repositories | Handle database operations |
| Models | Define database structures |
| Middleware | Authentication and validation |

## 6. Low-Level Design (LLD)

### 6.1 Core Entities

The system consists of the following main entities:

1. ParkingLot
2. ParkingFloor
3. ParkingSpot
4. Vehicle
5. ParkingTicket
6. ParkingTransaction
7. FeeConfiguration
8. Payment

### 6.2 Vehicle

Represents a vehicle entering the parking facility.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique vehicle ID |
| vehicleNumber | String | Vehicle registration number |
| vehicleType | Enum | MOTORCYCLE, CAR, BUS |
| createdAt | Date | Record creation time |

### 6.3 ParkingLot

Represents the complete parking facility.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique parking lot ID |
| name | String | Parking lot name |
| address | String | Parking location |
| totalFloors | Number | Total number of floors |
| isActive | Boolean | Parking lot status |

### 6.4 ParkingFloor

Represents an individual floor.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique floor ID |
| parkingLotId | ObjectId | Associated parking lot |
| floorNumber | Number | Floor number |
| totalSpots | Number | Total parking spots |
| isActive | Boolean | Floor availability |

### 6.5 ParkingSpot

Represents an individual parking space.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique spot ID |
| floorId | ObjectId | Associated floor |
| spotNumber | String | Spot identification |
| spotType | Enum | MOTORCYCLE, CAR, BUS |
| status | Enum | AVAILABLE, OCCUPIED, MAINTENANCE |
| version | Number | Optimistic locking version |

### 6.6 ParkingTicket

Represents a ticket generated when a vehicle enters.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique ticket ID |
| ticketNumber | String | Unique ticket number |
| vehicleId | ObjectId | Associated vehicle |
| parkingSpotId | ObjectId | Assigned spot |
| entryTime | Date | Vehicle entry time |
| exitTime | Date | Vehicle exit time |
| status | Enum | ACTIVE, COMPLETED, CANCELLED |

### 6.7 ParkingTransaction

Stores the complete parking transaction.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Transaction ID |
| ticketId | ObjectId | Associated ticket |
| vehicleId | ObjectId | Vehicle reference |
| parkingSpotId | ObjectId | Assigned spot |
| entryTime | Date | Entry timestamp |
| exitTime | Date | Exit timestamp |
| durationMinutes | Number | Total parking duration |
| parkingFee | Number | Calculated fee |
| paymentStatus | Enum | PENDING, PAID, FAILED |
| transactionStatus | Enum | ACTIVE, COMPLETED |

### 6.8 FeeConfiguration

Stores parking rates for different vehicle types.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Configuration ID |
| vehicleType | Enum | Vehicle category |
| hourlyRate | Number | Hourly parking charge |
| dailyRate | Number | Daily parking charge |
| gracePeriodMinutes | Number | Free parking duration |
| isActive | Boolean | Configuration status |

## 7. Database Relationships

```text
ParkingLot
    |
    | 1:N
    v
ParkingFloor
    |
    | 1:N
    v
ParkingSpot

Vehicle
    |
    | 1:N
    v
ParkingTicket
    |
    | 1:1
    v
ParkingTransaction

FeeConfiguration
    |
    | Used by
    v
Fee Calculation Service

ParkingTransaction
    |
    | 1:1
    v
Payment
```

### Important Database Indexes

Create indexes to improve query performance.

| Collection | Index | Purpose |
|---|---|---|
| vehicles | vehicleNumber (unique) | Vehicle lookup |
| parkingSpots | floorId, status, spotType | Spot allocation |
| parkingTickets | ticketNumber (unique) | Ticket lookup |
| parkingTickets | vehicleId, status | Active ticket lookup |
| parkingTransactions | ticketId (unique) | Transaction lookup |

For active vehicle tracking, use a partial unique index to prevent multiple active parking tickets for the same vehicle.

For parking spot occupancy, use a partial unique index on `parkingSpotId` for active tickets.

### List API Pagination

The parking lot and parking floor list endpoints accept `page` and `limit` query
parameters. Both default to page 1 with 20 records and cap `limit` at 100.
Parking floors can additionally be filtered by `parkingLotId`.

```text
GET /api/v1/parking-lots?page=1&limit=20
GET /api/v1/parking-floors?parkingLotId=<id>&page=1&limit=20
```

List responses keep records in `data` and include `pagination` metadata
(`page`, `limit`, and `hasMore`).

## 8. Parking Spot Allocation Algorithm

### Vehicle and Spot Compatibility

| Vehicle Type | Compatible Spot |
|---|---|
| Motorcycle | Motorcycle |
| Car | Car |
| Bus | Bus |

For this initial design, use exact spot-type matching.

Future improvements can introduce flexible allocation, such as allowing a motorcycle to occupy a car-sized spot.

### Allocation Strategy

Use the following approach:

1. Receive the vehicle type.
2. Find available parking spots matching the vehicle type.
3. Sort available spots according to the allocation strategy.
4. Attempt to reserve the first available spot atomically.
5. If reservation succeeds, create the parking ticket.
6. If reservation fails because another request claimed the spot, try another available spot.
7. Return an error if no compatible spot is available.

### Pseudocode

```javascript
async function allocateParkingSpot(vehicleType) {

    const availableSpots = await findAvailableSpots({
        spotType: vehicleType
    });

    for (const spot of availableSpots) {

        const reservedSpot = await reserveSpotAtomically(
            spot._id
        );

        if (reservedSpot) {
            return reservedSpot;
        }
    }

    throw new Error("No parking spot available");
}
```

The `reserveSpotAtomically()` operation must update a spot only when its current status is AVAILABLE.

## 9. Check-In Workflow

```text
Vehicle Arrives
      |
      v
Validate Vehicle Details
      |
      v
Check Existing Active Ticket
      |
      v
Find Available Parking Spot
      |
      v
Reserve Spot Atomically
      |
      v
Create Parking Ticket
      |
      v
Record Entry Timestamp
      |
      v
Return Ticket Details
```

### Check-In Response Example

```json
{
  "success": true,
  "message": "Vehicle checked in successfully",
  "data": {
    "ticketNumber": "PKG-2026-00001",
    "vehicleNumber": "DL01AB1234",
    "vehicleType": "CAR",
    "floorNumber": 1,
    "spotNumber": "A-102",
    "entryTime": "2026-12-18T10:00:00.000Z",
    "status": "ACTIVE"
  }
}
```

## 10. Check-Out Workflow

```text
Vehicle Requests Exit
        |
        v
Find Active Parking Ticket
        |
        v
Record Exit Timestamp
        |
        v
Calculate Parking Duration
        |
        v
Calculate Parking Fee
        |
        v
Process Payment
        |
        v
Mark Transaction Completed
        |
        v
Release Parking Spot
        |
        v
Return Final Bill
```

### Check-Out Response Example

```json
{
  "success": true,
  "message": "Vehicle checked out successfully",
  "data": {
    "ticketNumber": "PKG-2026-00001",
    "vehicleNumber": "DL01AB1234",
    "entryTime": "2026-12-18T10:00:00.000Z",
    "exitTime": "2026-12-18T13:30:00.000Z",
    "durationMinutes": 210,
    "parkingFee": 100,
    "paymentStatus": "PAID",
    "status": "COMPLETED"
  }
}
```

## 11. Parking Fee Calculation Logic

The parking fee is calculated according to the vehicle type and total parking duration.

### Sample Parking Rates

| Vehicle Type | Hourly Rate | Daily Rate |
|---|---:|---:|
| Motorcycle | ₹10 | ₹100 |
| Car | ₹30 | ₹300 |
| Bus | ₹50 | ₹500 |

These are example rates and should be configurable.

### Calculation Rules

1. Calculate the total duration in minutes.
2. Subtract the applicable grace period.
3. Convert the remaining duration into billable hours using ceiling.
4. Apply the vehicle's hourly rate.
5. Apply the daily rate or daily cap according to the configured pricing policy.

### Example

Suppose:

- Vehicle type: Car
- Entry time: 10:00 AM
- Exit time: 1:30 PM
- Hourly rate: ₹30
- Billable duration: 3.5 hours

Calculation:

```text
Total Duration = 3.5 hours

Billable Hours = Math.ceil(3.5)

Parking Fee = 4 × 30

Parking Fee = ₹120
```

The actual fee policy should be finalized before implementation. This example uses hourly rounding.

### Pseudocode

```javascript
function calculateParkingFee(
    entryTime,
    exitTime,
    hourlyRate,
    gracePeriodMinutes = 0
) {

    const durationMinutes = Math.max(
        0,
        Math.ceil((exitTime - entryTime) / 60000)
    );

    const billableMinutes = Math.max(
        0,
        durationMinutes - gracePeriodMinutes
    );

    if (billableMinutes === 0) {
        return 0;
    }

    const billableHours = Math.ceil(
        billableMinutes / 60
    );

    return billableHours * hourlyRate;
}
```

## 12. Concurrency Handling

Concurrency is one of the most important aspects of this system.

Imagine two vehicles arrive simultaneously and request the same available parking spot.

Without concurrency control, both requests might receive the same spot.

### 12.1 Atomic Spot Reservation

Use an atomic conditional update.

```javascript
const reservedSpot = await ParkingSpot.findOneAndUpdate(
    {
        _id: spotId,
        status: "AVAILABLE"
    },
    {
        $set: {
            status: "OCCUPIED"
        }
    },
    {
        new: true
    }
);
```

If the update returns `null`, another request has already reserved the spot.

### 12.2 Database Transactions

Use MongoDB transactions for operations involving multiple collections.

**Check-In Transaction:**

- Reserve parking spot.
- Create or retrieve vehicle.
- Create parking ticket.
- Commit transaction.

**Check-Out Transaction:**

- Validate active ticket.
- Calculate parking fee.
- Record payment.
- Complete parking transaction.
- Release parking spot.
- Commit transaction.

If any operation fails, roll back the transaction.

MongoDB transactions require a replica set or sharded cluster.

### 12.3 Idempotency

Prevent duplicate requests from creating multiple tickets or payments.

Use an idempotency key for check-in and payment operations.

## 13. REST API Design

Base URL:

```text
/api/v1
```

### Vehicle APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /vehicles | Register vehicle |
| GET | /vehicles/:id | Get vehicle details |
| GET | /vehicles/number/:number | Find vehicle by registration number |

### Parking APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /parking/check-in | Vehicle entry |
| POST | /parking/check-out | Vehicle exit |
| GET | /parking/tickets/:ticketId | Get ticket details |
| GET | /parking/active | Get active parking tickets |

### Parking Spot APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /parking-spots | Get all parking spots |
| GET | /parking-spots/available | Get available spots |
| GET | /parking-spots/:id | Get spot details |
| GET | /parking-spots/availability | Get availability summary |

### Parking Floor APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /floors | Create parking floor |
| GET | /floors | Get all floors |
| GET | /floors/:id | Get floor details |

### Fee Configuration APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /fees | Get parking fee configuration |
| POST | /fees | Create fee configuration |
| PATCH | /fees/:id | Update fee configuration |

## 14. Suggested Project Structure

```text
smart-parking-system/
│
├── src/
│   │
│   ├── config/
│   │   └── database.js
│   │
│   ├── modules/
│   │   │
│   │   ├── vehicle/
│   │   │   ├── vehicle.model.js
│   │   │   ├── vehicle.controller.js
│   │   │   ├── vehicle.service.js
│   │   │   └── vehicle.routes.js
│   │   │
│   │   ├── parking-lot/
│   │   │   ├── parkingLot.model.js
│   │   │   ├── parkingLot.controller.js
│   │   │   ├── parkingLot.service.js
│   │   │   └── parkingLot.routes.js
│   │   │
│   │   ├── parking-floor/
│   │   │   ├── parkingFloor.model.js
│   │   │   ├── parkingFloor.controller.js
│   │   │   ├── parkingFloor.service.js
│   │   │   └── parkingFloor.routes.js
│   │   │
│   │   ├── parking-spot/
│   │   │   ├── parkingSpot.model.js
│   │   │   ├── parkingSpot.controller.js
│   │   │   ├── parkingSpot.service.js
│   │   │   └── parkingSpot.routes.js
│   │   │
│   │   ├── parking-ticket/
│   │   │   ├── parkingTicket.model.js
│   │   │   ├── parkingTicket.controller.js
│   │   │   ├── parkingTicket.service.js
│   │   │   └── parkingTicket.routes.js
│   │   │
│   │   ├── payment/
│   │   │   ├── payment.model.js
│   │   │   ├── payment.controller.js
│   │   │   ├── payment.service.js
│   │   │   └── payment.routes.js
│   │   │
│   │   └── fee/
│   │       ├── fee.model.js
│   │       ├── fee.controller.js
│   │       └── fee.service.js
│   │
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validateRequest.js
│   │
│   ├── utils/
│   │   ├── generateTicket.js
│   │   └── calculateDuration.js
│   │
│   ├── routes/
│   │   └── index.js
│   │
│   └── server.js
│
├── tests/
│   ├── vehicle.test.js
│   ├── parking.test.js
│   ├── allocation.test.js
│   └── fee.test.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 15. Error Handling

The system should handle the following scenarios:

| Scenario | Expected Response |
|---|---|
| Invalid vehicle type | 400 Bad Request |
| Vehicle already parked | 409 Conflict |
| No available parking spot | 409 Conflict |
| Invalid ticket ID | 404 Not Found |
| Ticket already completed | 409 Conflict |
| Parking spot already occupied | 409 Conflict |
| Payment failed | Payment failure response |
| Database connection failure | 500 Internal Server Error |

Use centralized error-handling middleware to maintain consistent API responses.

## 16. Testing Strategy

### Unit Testing

- Vehicle validation.
- Parking spot compatibility.
- Parking allocation algorithm.
- Parking duration calculation.
- Parking fee calculation.

### Integration Testing

- Complete vehicle check-in.
- Complete vehicle check-out.
- Parking ticket generation.
- Spot availability updates.
- Database transaction rollback.

### Concurrency Testing

- Multiple vehicles requesting the same spot.
- Multiple vehicles entering simultaneously.
- Multiple vehicles exiting simultaneously.
- Duplicate check-in requests.
- Duplicate payment requests.

### Edge Cases

- Vehicle enters and exits within the grace period.
- Vehicle stays for multiple days.
- Parking lot is completely full.
- Parking spot becomes unavailable during allocation.
- Invalid or duplicate vehicle registration numbers.
- Payment fails during checkout.
- Application crashes during a parking transaction.

## 17. Future Enhancements

- Automatic number plate recognition (ANPR).
- QR-code-based parking tickets.
- Online payment integration.
- Dynamic parking pricing.
- Real-time dashboard.
- WebSocket-based availability updates.
- Reservation and advance booking.
- EV charging parking spots.
- Admin dashboard and reporting.
- Multi-parking-lot management.

## 18. Technology Stack

Suggested implementation stack:

| Component | Technology |
|---|---|
| Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| Validation | Joi / Zod |
| API Testing | Postman |
| Testing | Jest / Supertest |
| Version Control | Git / GitHub |

## 19. Implementation Roadmap

The project will be developed incrementally.

| Phase | Task | Priority |
|---|---|---|
| Phase 1 | Project setup and database connection | High |
| Phase 2 | Design and implement database models | High |
| Phase 3 | Parking lot and floor management | High |
| Phase 4 | Parking spot management | High |
| Phase 5 | Vehicle registration | High |
| Phase 6 | Parking spot allocation algorithm | High |
| Phase 7 | Vehicle check-in and ticket generation | High |
| Phase 8 | Parking fee calculation | High |
| Phase 9 | Vehicle check-out and spot release | High |
| Phase 10 | Concurrency handling and transactions | High |
| Phase 11 | Testing and error handling | High |
| Phase 12 | Documentation and optimization | Medium |

## 20. Conclusion

The Smart Parking Lot Management System demonstrates the practical application of object-oriented design, database modeling, algorithm design, transaction management, and concurrency control.

The system is designed with modularity and extensibility in mind, allowing additional features such as online payments, vehicle recognition, and parking reservations to be integrated in the future.

The initial implementation will focus on reliable vehicle entry and exit management, accurate fee calculation, efficient parking spot allocation, and maintaining consistent parking availability.