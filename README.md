<p align="center">
  <a href="https://nestjs.com/" target="_blank">
    <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
  </a>
</p>

<p align="center">
  A progressive <a href="https://nodejs.org/" target="_blank">Node.js</a> framework project demonstrating <strong>event-sourcing</strong> using <strong>NestJS</strong>, <strong>TypeORM</strong>, and <strong>BullMQ</strong> for background queue processing.
</p>

---

## Features

- REST API for `Product` management (CRUD)
- Event-driven architecture: triggers events when a product is created
- Background queue processing with **BullMQ** and **Redis**
- Flexible queue architecture:
  - Local development: all workers in a single process
  - Production: independent workers per queue for scaling
- Type-safe with **TypeScript**, **class-validator**, and **class-transformer**
- MySQL database integration via **TypeORM**

---

## Requirements

- Node.js >= 20
- Redis (for queue)
- MySQL (or any TypeORM-supported database)

---

## Project Setup

```bash
# Install dependencies
npm install

# add .env file
cp .env.example .env

# Generate a migration
npm run migration:generate -- -n MigrationName

# Run migrations
npm run migration:run

# Start API server in watch mode
npm run start:dev

# Start worker
npm run start:worker
```

---

## API Documentation

### Product

#### Create

`POST /products`

Request body:

```json
{
  "name": "Product Name",
  "price": 100,
  "description": "Product description"
}
```