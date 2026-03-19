# Quick Start - Serox Tradings

This project now uses a separated architecture:
- Frontend: Next.js app in the project root
- Backend: Express API in backend/server.js
- Database: MySQL (managed with MySQL Workbench)

## 1) Install dependencies

From project root:

npm install
npm --prefix backend install

## 2) Create MySQL database in Workbench

Open MySQL Workbench and run:

SOURCE backend/schema.sql;

This creates:
- Database: serox_tradings
- Table: contact_messages

## 3) Configure environment

Frontend .env.local (already present in root):
- NEXT_PUBLIC_BACKEND_URL=http://localhost:5000

Backend .env (create backend/.env from backend/.env.example):
- PORT=5000
- FRONTEND_URL=http://localhost:3000
- DB_HOST=localhost
- DB_PORT=3306
- DB_USER=root
- DB_PASSWORD=your_mysql_password
- DB_NAME=serox_tradings

## 4) Run frontend and backend

Option A: two terminals

Terminal 1 (root):
- npm run dev:frontend

Terminal 2 (root):
- npm run dev:backend

Option B: one command

- npm run dev:all

## 5) Verify

- Frontend: http://localhost:3000
- Backend health: http://localhost:5000/api/health

## 6) Test flow

1. Open Contact page on frontend.
2. Submit a message.
3. Open Admin page and confirm message appears.
4. In MySQL Workbench run:

SELECT * FROM serox_tradings.contact_messages ORDER BY created_at DESC;
