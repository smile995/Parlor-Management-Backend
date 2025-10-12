# Parlour Management Backend

Backend API for Jerin Parlour, built with Node.js, Express, TypeScript, and MongoDB. It provides RESTful endpoints for managing parlour services, packages, categories, staff, bookings, reviews, and user authentication.

---

## Table of Contents

- [Features](#features)
- [ER Diagram](#er-diagram)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Data Models](#data-models)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Development](#development)
  - [Build](#build)
  - [Production Start](#production-start)
- [API Endpoints](#api-endpoints)
- [Deployment](#deployment)
- [License](#license)
- [Author](#author)

---

## Features

- User authentication (register, login)
- Category management
- Service management
- Package management
- Booking management
- Staff (teammate) management
- Client reviews
- Secure environment configuration
- CORS support for frontend integration
- Soft delete for packages
- Automatic timestamps for records

---

## ER Diagram

[View ER Diagram](https://lucid.app/lucidchart/c2074163-b5a6-4aed-82fd-0e8129d08e99/edit?viewport_loc=-3444%2C-1140%2C5305%2C2445%2C0_0&invitationId=inv_2bf89bd0-2470-43e7-a5cb-79766265e967)

---

## Tech Stack

- **Node.js**
- **Express**
- **TypeScript**
- **MongoDB** (Mongoose)
- **Vercel** (deployment ready)

---

## Project Structure

```
.env
.gitignore
package.json
README.md
tsconfig.json
vercel.json
src/
  app.ts
  server.ts
  api/
    index.ts
  app/
    config/
    Controllers/
    Errors/
    Interfaces/
    Middlewares/
    Routes/
      authRoutes.ts
      categoryRouter.ts
      servicesRoutes.ts
      packagesRoutes.ts
      bookingRoutes.ts
      teammateRoutes.ts
      reviewRoutes.ts
    SchemaModels/
      package.model.ts
    Services/
    Utils/
    Validations/
```

---

## Data Models

### Package Model

- `_id`: String (required)
- `name`: String (required)
- `servicesNames`: [String] (required)
- `availableStaff`: [String] (optional)
- `description`: String (required)
- `totalPrice`: Number (required)
- `benefits`: [String] (optional)
- `discount`: Number (optional, default: 0)
- `duration`: String (required)
- `image`: String (required)
- `rating`: Number (optional, default: 0)
- `totalBookings`: Number (optional, default: 0)
- `products`: [String] (optional)
- `preparation`: String (optional)
- `status`: String (optional, default: "Active")
- `isDeleted`: Boolean (default: false)
- `createdAt`, `updatedAt`: Date (auto-generated)

Other models (Service, Category, Booking, Teammate, Review, User) follow similar conventions and are defined in `src/app/SchemaModels/`.

---

## Getting Started

### Prerequisites

- Node.js >= 18
- MongoDB instance (local or cloud)

### Installation

```sh
git clone https://github.com/yourusername/parlour-management-backend.git
cd parlour-management-backend
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```
PORT=5000
MONGODB_URL=your_mongodb_connection_string
```

### Development

```sh
npm run dev
```

### Build

```sh
npm run build
```

### Production Start

```sh
npm start
```

---

## API Endpoints

Base path: `/api/v1`

| Resource    | Path                    | Description                |
|-------------|-------------------------|----------------------------|
| Auth        | `/auth`                 | Register, login            |
| Categories  | `/categories`           | Manage categories          |
| Services    | `/services`             | Manage services            |
| Packages    | `/packages`             | Manage packages            |
| Bookings    | `/bookings`             | Manage bookings            |
| Teammates   | `/teammates`            | Manage staff               |
| Reviews     | `/reviews`              | Manage client reviews      |

Example endpoints:
- `POST /api/v1/auth/register` — Register user
- `POST /api/v1/auth/login` — Login user
- `GET /api/v1/categories` — List categories
- `GET /api/v1/services` — List services
- `GET /api/v1/packages` — List packages
- `GET /api/v1/bookings` — List bookings
- `GET /api/v1/teammates` — List staff
- `GET /api/v1/reviews` — List reviews

---

## Deployment

Ready to deploy on [Vercel](https://vercel.com/) using the provided `vercel.json`.

---

## License

ISC

---

## Author

Amir Hamza Ismail