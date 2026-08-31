# Inventory and Supply Management API

This project exposes a REST API built with Node.js, TypeScript, Express, Sequelize, PostgreSQL, JWT authentication, Swagger, and Docker.

Repository URL:
https://github.com/Maru-rc/Configuracion_inicial_prueba

## Technologies used

- Node.js 18+
- TypeScript
- Express.js
- Sequelize ORM
- PostgreSQL
- JWT for authentication
- Swagger / OpenAPI for API documentation
- Docker / Docker Compose
- bcrypt for password hashing
- dotenv for environment variables

## Project structure

```text
src/
├── auth/
├── config/
├── controllers/
├── docs/
├── dto/
├── middlewares/
├── models/
├── repositories/
├── routes/
├── services/
├── utils/
├── index.ts
└── seeders/
```

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- Docker and Docker Compose
- PostgreSQL database (or use the included Docker service)

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Maru-rc/Configuracion_inicial_prueba.git
cd Configuracion_inicial_prueba
```

2. Install dependencies:

```bash
npm install
```

3. Create your environment file:

```bash
cp .env.example .env
```

4. Update the values in `.env` with your local configuration:

```env
PORT=3000
DB_HOST=db
DB_PORT=5432
DB_NAME=app_db
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET_KEY=change_this_secret_key
```

5. Start the database with Docker Compose:

```bash
docker compose up -d --build
```

## Environment variables example

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=app_db
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET_KEY=super_secure_key_here
```

Notes:
- `DB_HOST` can be `localhost` for a local PostgreSQL instance or `db` when running with Docker Compose.
- `JWT_SECRET_KEY` must be a strong secret and should never be committed to source control.

## Running the project

### Development mode

```bash
npm run dev
```

The server starts with `tsx watch` and automatically reloads when files change.

### Production build

```bash
npm run build
npm start
```

The compiled app is served from `dist/index.js`.

## Swagger documentation

Once the server is running, the OpenAPI documentation is available at:

```text
http://localhost:3000/api-docs
```

## Running seeders with JSON test data

The project includes a `src/seeders` folder for test data loading. If you add files with JSON payloads, run the seeder process using a command like the following:

```bash
npx tsx src/seeders/run-seeders.ts
```

Example structure:

```text
src/seeders/
├── clinics.json
├── warehouses.json
├── medicines.json
├── inventory.json
└── run-seeders.ts
```

Example `run-seeders.ts` flow:

```ts
import fs from 'fs';
import path from 'path';

const seedDirectory = path.join(__dirname);
const files = ['clinics.json', 'medicines.json'];

for (const file of files) {
  const raw = fs.readFileSync(path.join(seedDirectory, file), 'utf-8');
  const payload = JSON.parse(raw);
  console.log(`Seeding ${file}:`, payload.length);
}
```

If you already have a custom seeder script in your environment, use it with your project-specific command. The key idea is to load JSON files into the database in a controlled order, typically:

1. Clinics
2. Warehouses
3. Medicines
4. Inventory
5. Supply requests

## Docker execution

To run the full stack with the configured PostgreSQL container:

```bash
docker compose up --build
```

Then access the API at:

```text
http://localhost:3000
```

## API authentication

Most endpoints require a bearer token. Log in using the `/api/users/login` route and include the returned token in the `Authorization` header:

```http
Authorization: Bearer <your-jwt>
```

## Notes

- The application uses soft deletes via the `estaUsando` flag instead of hard deleting records.
- The request lifecycle is separated into controllers, services, repositories, and models to keep the codebase modular and easier to maintain.
