# Cravio 🍕 — Food Delivery REST API

A backend REST API for a food delivery platform built with Node.js, Express, MongoDB, and JWT authentication.

## Features

- JWT-based authentication with role-based access control
- 3 roles: Customer, Restaurant Owner, Delivery Partner
- Restaurant management (create, update, filter by cuisine/city)
- Menu management (add, update, delete items)
- Order placement with automatic total calculation
- Forward-only order status flow: `pending → confirmed → preparing → out_for_delivery → delivered`
- Role-enforced status transitions (owner confirms/prepares, delivery partner delivers)

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas + Mongoose
- **Auth:** JWT + bcryptjs
- **Dev Tool:** Nodemon

## Project Structure

```
Cravio/
├── config/        # DB connection
├── controllers/   # Business logic
├── middleware/    # Auth + role guards
├── models/        # Mongoose schemas
├── routes/        # API endpoints
├── .env           # Environment variables
└── server.js      # Entry point
```

## API Endpoints

### Auth
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |

### Restaurants
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/restaurants | Public |
| POST | /api/restaurants | Restaurant Owner |
| GET | /api/restaurants/mine | Restaurant Owner |
| PUT | /api/restaurants/:id | Restaurant Owner |

### Menu
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/menu/:restaurantId | Public |
| POST | /api/menu/:restaurantId | Restaurant Owner |
| PUT | /api/menu/item/:itemId | Restaurant Owner |
| DELETE | /api/menu/item/:itemId | Restaurant Owner |

### Orders
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/orders | Customer |
| PUT | /api/orders/:id/status | Owner / Delivery Partner |
| GET | /api/orders/my | Customer |
| GET | /api/orders/restaurant/:id | Restaurant Owner |

## Setup

```bash
git clone https://github.com/itzPR4TIK/Cravio.git
cd Cravio
npm install
```

Create a `.env` file:
```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
```

```bash
npm run dev
```

## Author

Pratik Nagpure — [GitHub](https://github.com/itzPR4TIK) 
