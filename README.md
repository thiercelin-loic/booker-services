<img src="./public/favicon.ico" alt="Booker" width="100" />

# Booker - Customizable Booking Platform

Backend services and deployment entrypoint for the Booker platform.

![Node.js](https://img.shields.io/badge/node-%3E%3D20-339933?logo=node.js&logoColor=white)
![NestJS](https://img.shields.io/badge/nestjs-11-E0234E?logo=nestjs&logoColor=white)
![Docker](https://img.shields.io/badge/docker-compose-2496ED?logo=docker&logoColor=white)
![MySQL](https://img.shields.io/badge/mysql-5.7-4479A1?logo=mysql&logoColor=white)
![Redis](https://img.shields.io/badge/redis-alpine-DC382D?logo=redis&logoColor=white)

## Table of Contents

- [Booker - Customizable Booking Plateform](#booker---customizable-booking-plateform)
  - [Table of Contents](#table-of-contents)
  - [Description](#description)
  - [Demo](#demo)
  - [Features](#features)
  - [Tech Stack](#tech-stack)
  - [Project Structure](#project-structure)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Usage](#usage)
    - [Option 1: Full Stack (Recommended)](#option-1-full-stack-recommended)
    - [Option 2: API Only (Local Backend Dev)](#option-2-api-only-local-backend-dev)
  - [Environment Variables](#environment-variables)
  - [API Endpoints](#api-endpoints)
  - [Scripts](#scripts)
  - [Contributing](#contributing)
  - [License](#license)

## Description

`booker-services` is the NestJS backend for Booker and the canonical deployment
entrypoint for the full stack. It provides domain APIs for auth, users,
listings, bookings, reviews, inbox, and messages, and orchestrates the runtime
stack with Docker Compose.

## Demo

After full-stack deployment, open:

- Frontend: `https://localhost`
- API (proxied): `https://localhost/api/listings`

For API-only local development, use:

- API direct: `http://localhost:3000/listings`

## Features

- Modular NestJS architecture by domain.
- JWT-based authentication.
- Redis-backed messaging/inbox flows.
- MySQL persistence through TypeORM.
- One-command full-stack deployment (`npm run deploy`).
- SSL cert persistence via mounted `certbot` volume.

## Tech Stack

- TypeScript
- NestJS 11
- TypeORM
- MySQL 5.7
- Redis (alpine image)
- Docker Compose
- Python (deployment helper script)

## Project Structure

Expected sibling layout:

```text
your-project/
├── booker-client/
└── booker-services/
```

Key backend modules:

- `src/auth`
- `src/users`
- `src/listings`
- `src/bookings`
- `src/reviews`
- `src/inbox`
- `src/messages`

## Prerequisites

1. Node.js LTS and npm
2. Python 3
3. Docker Desktop (with Compose support)

## Installation

From this directory:

```bash
npm install
```

## Usage

### Option 1: Full Stack (Recommended)

Run the full Booker stack from `booker-services`:

```bash
npm run deploy
```

This builds and starts:

1. `booker-client` (ports `80`, `443`)
2. `booker-core` API (port `3000`)
3. `booker-database` (MySQL)
4. `booker-cache` (Redis)

### Option 2: API Only (Local Backend Dev)

Start dependencies:

```bash
docker compose up -d database cache
```

Run Nest in watch mode:

```bash
npm run start:dev
```

## Environment Variables

The project uses `.env` at the repository root.

Create it from the example template:

```bash
cp .env.example .env
```

PowerShell equivalent:

```powershell
Copy-Item .env.example .env
```

```env
BOOKER_HOST=database
BOOKER_DB_PORT=3306
BOOKER_USERNAME=root
BOOKER_PASSWORD=password
BOOKER_DATABASE=booker
REDIS_HOST=booker-cache
REDIS_PORT=6379
BOOKER_CLIENT_DOMAIN=localhost
BOOKER_CLIENT_EMAIL=admin@example.com
JWT_SECRET=supersecret
JWT_EXPIRES_IN=3600s
THROTTLE_TTL=60
THROTTLE_LIMIT=10
```

## API Endpoints

Top-level route prefixes:

- `/auth`
- `/users`
- `/listings`
- `/bookings`
- `/reviews`
- `/inbox`
- `/messages`

Examples:

- Direct API: `GET http://localhost:3000/listings`
- Through client proxy: `GET https://localhost/api/listings`

## Scripts

```bash
npm run start
npm run start:dev
npm run start:prod
npm run build
npm run lint
npm run test
npm run test:e2e
npm run test:cov

npm run deploy
npm run deploy:up
npm run deploy:down
npm run deploy:logs
```

## Contributing

This repository is currently maintained as part of the Booker workspace.

Detailed workflow and standards are documented in `CONTRIBUTING.md`.

If you want to propose changes:

1. Open an issue describing the problem and proposal.
2. Create a branch from `main` (for example: `feat/<scope>` or `fix/<scope>`).
3. Keep commits small and atomic, and use imperative commit messages.
4. Submit a focused pull request with tests or reproduction steps.
5. Request at least one review before merge.
6. Keep README and deployment docs updated when behavior changes.

## License

This project is marked `UNLICENSED` in `package.json`.
