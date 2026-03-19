# Deployment Guide (Public Link)

This project is split into:
- Frontend: Next.js (deploy to Vercel)
- Backend: Express API (deploy to Render or Railway)
- Database: MySQL (use any hosted MySQL provider)

## 1. Push code to GitHub

From project root:

- git init
- git add .
- git commit -m "Prepare production deployment"
- git branch -M main
- git remote add origin https://github.com/your-user/serox.git
- git push -u origin main

## 2. Deploy backend first (Render)

Use Render to host backend API in backend folder.

1. Open Render dashboard and create New Web Service.
2. Connect your GitHub repo.
3. Root Directory: backend
4. Build Command: npm install
5. Start Command: npm run start
6. Set environment variables:
   - PORT=5000
   - FRONTEND_URL=https://your-vercel-app.vercel.app
   - FRONTEND_URLS=https://your-vercel-app.vercel.app,https://your-custom-domain.com
   - DB_HOST=your-mysql-host
   - DB_PORT=3306
   - DB_USER=your-mysql-user
   - DB_PASSWORD=your-mysql-password
   - DB_NAME=serox_tradings
7. Deploy and copy backend URL, for example:
   - https://serox-tradings-backend.onrender.com

8. Verify health endpoint:
   - https://serox-tradings-backend.onrender.com/api/health

## 3. Set up MySQL database

Use your hosted MySQL provider and run schema:

- Open your SQL client (Workbench or provider SQL console)
- Run script from backend/schema.sql

Ensure table contact_messages exists.

## 4. Deploy frontend on Vercel

1. Open Vercel dashboard and import the same GitHub repo.
2. Framework preset: Next.js
3. Root Directory: .
4. Set environment variable:
   - NEXT_PUBLIC_BACKEND_URL=https://serox-tradings-backend.onrender.com
5. Deploy.

Your live frontend link will look like:
- https://your-project-name.vercel.app

## 5. Update backend CORS after frontend deploy

Once you know exact Vercel URL and any custom domain:
- Update FRONTEND_URL and FRONTEND_URLS in Render env vars
- Redeploy backend

## 6. Final validation

- Open frontend URL from Vercel
- Submit contact form on Contact page
- Open Admin page and verify message appears
- Test delete message

## Optional: Custom domain

- Add domain in Vercel project settings
- Point DNS records as instructed
- Add custom domain to FRONTEND_URLS on backend

## Alternative backend host (Railway)

You can use Railway instead of Render:
- Deploy backend with rootDir=backend
- Add same env vars
- Use Railway app URL as NEXT_PUBLIC_BACKEND_URL in Vercel
