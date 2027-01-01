# LessTaxi HR & Attendance

Mini HR & Attendance Management System for the LessTaxi Software Engineer Trainee assessment.

## Stage 01 status

Stage 01 establishes the TypeScript monorepo, a Vite React frontend, an Express backend, environment validation, health checking, automated tests, and CI. Database, authentication, employees, attendance, reports, and deployment are intentionally not implemented yet.

## Technology stack

- Frontend: React, Vite, TypeScript, Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod, Axios, Lucide React
- Backend: Node.js, Express, TypeScript, Helmet, CORS, Zod
- Quality: ESLint, Prettier, Vitest, Supertest, React Testing Library, GitHub Actions

## Architecture

The repository is an npm-workspaces monorepo. `client` is a feature-oriented React application and `server` is a layered Express application with separate app construction and server startup. The health route is deliberately independent of any database so the Stage 01 application can be verified locally without external credentials.

## Prerequisites

- Node.js 22.13 or newer
- npm 10 or newer

## Installation

```bash
npm ci
copy client/.env.example client/.env
copy server/.env.example server/.env
```

On macOS/Linux, replace `copy` with `cp`.

## Environment configuration

The committed `.env.example` files contain safe local defaults. Never commit `.env` files or real credentials.

- Frontend: `VITE_API_URL=http://localhost:3000/api`
- Backend: `PORT=3000`, `CLIENT_ORIGIN=http://localhost:5173`, `NODE_ENV=development`

## Development commands

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm test
npm run format
npm run format:check
```

## URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- Health check: http://localhost:3000/api/health

## License

This assessment project is maintained for educational and evaluation purposes.
