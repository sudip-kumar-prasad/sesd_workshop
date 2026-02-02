# Library Management System API

A full-fledged backend built with Node.js, Express, MongoDB, and TypeScript using the Controller-Service-Repository (CSR) pattern.

## Features

- **Auth**: Register/Login with JWT and Bcrypt hashing.
- **Books**: Complete CRUD with search, filter, sort, and pagination.
- **Validation**: Strict request validation using Zod.
- **Security**: Helmet, CORS, and role-based access control.
- **Error Handling**: Centralized error middleware with custom HttpException.

## Structure

```text
src/
├── config/         # DB configuration
├── controllers/    # Presentation layer
├── middlewares/    # Auth, Validation, Error Handling
├── models/         # Database schemas
├── repositories/   # Data access layer (Generics used)
├── routes/         # API endpoint definitions
├── services/       # Business logic layer
├── utils/          # Interfaces and validation schemas
├── app.ts          # Express application setup
└── server.ts       # Server entry point
```

## Getting Started

1. Clone and install: `npm install`
2. Set `.env` variables (see `.env.example`)
3. Run dev: `npm run dev`
4. Build: `npm run build`
