# Parlour Management Backend

This is the backend API for Jerin Parlour, built with Node.js, Express, TypeScript, and MongoDB. It provides RESTful endpoints for managing parlour services, packages, categories, staff, and user authentication.

## ER Diagram 
- [ER Diagram](https://lucid.app/lucidchart/c2074163-b5a6-4aed-82fd-0e8129d08e99/edit?viewport_loc=-3444%2C-1140%2C5305%2C2445%2C0_0&invitationId=inv_2bf89bd0-2470-43e7-a5cb-79766265e967)

## Features
- User authentication (signup, login)
- Service management (CRUD)
- Package management
- Category management
- Staff management
- Client reviews
- Secure environment configuration
- CORS support for frontend integration

## Tech Stack

- **Node.js**
- **Express**
- **TypeScript**
- **MongoDB** (via Mongoose)
- **Vercel** (deployment ready)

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
    SchemaModels/
    Services/
    Utils/
    Validations/
```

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

### Start (Production)

```sh
npm start
```

## API Endpoints

- `GET /` — Health check
- `POST /api/v1/auth/register` — Register user
- `POST /api/v1/auth/login` — Login user
- More endpoints for services, packages, categories, staff, and reviews (see source code)

## Deployment

This project is ready to deploy on [Vercel](https://vercel.com/) using the provided `vercel.json`.

## License

ISC

---

**Author:** Amir Hamza Ismail
