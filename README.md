# Serox Tradings (Pty) Ltd Website

Modern full-stack company website with separated frontend and backend.

## Stack
- Frontend: Next.js + React + Tailwind CSS
- Backend: Express.js
- Database: MySQL (managed with MySQL Workbench)

## Project Layout
- Frontend app: src + Next.js files in project root
- Backend API: backend/server.js
- Database schema: backend/schema.sql

## Prerequisites
- Node.js 18+
- MySQL Server 8+
- MySQL Workbench

## Setup

1. Install frontend dependencies

npm install

2. Install backend dependencies

npm --prefix backend install

3. Create MySQL database and table

Open MySQL Workbench and run:

SOURCE backend/schema.sql;

4. Configure frontend env in root .env.local

NEXT_PUBLIC_BACKEND_URL=http://localhost:5000

5. Configure backend env in backend/.env

Copy backend/.env.example to backend/.env and set:

PORT=5000
FRONTEND_URL=http://localhost:3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=serox_tradings

## Run

Option A: one command

npm run dev:all

Option B: separate terminals

Terminal 1 (frontend):
- npm run dev:frontend

Terminal 2 (backend):
- npm run dev:backend

## URLs
- Frontend: http://localhost:3000
- Backend health: http://localhost:5000/api/health

## API Endpoints
- POST /api/contact
- GET /api/contact
- GET /api/messages/:id
- DELETE /api/messages/:id

## Build Frontend

npm run build

## Notes
- MySQL Workbench is the management client; MySQL Server is the actual database engine.
- The admin page reads data from the Express backend using NEXT_PUBLIC_BACKEND_URL.
