# The Digital Pulse MB — MERN Stack Portfolio & Freelance Studio

Built by **Mayank Bhandari** (MCA, Full-Stack MERN Developer & Creative Lead — New Delhi, India).

A clean, modular **MERN Stack** (MongoDB, Express.js, React, Node.js) web application engineered for **Vercel** serverless deployment, featuring a portfolio showcase, interactive service & website pricing estimator, before/after product editing sliders, and MongoDB-backed inquiry & career portals.

## Tech Stack

- **Frontend:** React 19, Vite 6, React Router v7, Lucide Icons, Custom CSS Design System
- **Backend:** Node.js, Express.js (`server/app.js` + Vercel Serverless entry `api/index.js`)
- **Database:** MongoDB & Mongoose (with cached serverless connection + automatic in-memory fallback when `MONGODB_URI` is not set)
- **Deployment:** GitHub + Vercel (`vercel.json`)

## Project Structure

```text
├── api/
│   └── index.js                 # Vercel Serverless entry exporting Express app
├── public/
│   ├── assets/img/              # Studio logos, posters & sample visuals
│   ├── robots.txt
│   └── sitemap.xml
├── server/
│   ├── app.js                   # Express middleware & API routes
│   ├── dev.js                   # Local API server (port 5000)
│   ├── config/db.js             # Cached Mongoose connector
│   ├── data/catalog.js          # Shared service & website package catalog
│   ├── models/                  # Inquiry & CareerApplication Mongoose schemas
│   ├── routes/                  # /api/health, /api/packages, /api/inquiries, /api/careers
│   └── utils/storage.js         # Validation & fallback storage helpers
├── src/
│   ├── components/              # Reusable UI components
│   ├── data/studioData.js       # Portfolio, resume timeline & FAQ data
│   ├── pages/                   # Home, Projects, Services, About, Photoshoot, Career, Contact
│   ├── styles/global.css        # Responsive design system
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── vercel.json
└── vite.config.js
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and optionally set your `MONGODB_URI` and `ADMIN_PIN`:
   ```bash
   cp .env.example .env
   ```
3. Run both Express API (`:5000`) and Vite React client (`:5173`):
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /api/health` — API and database status
- `GET /api/packages` — Service and website pricing catalog
- `POST /api/inquiries` — Submit a client project brief
- `GET /api/inquiries` — Admin-only (`x-admin-pin` header) lead listing
- `POST /api/careers` — Submit a 2 hr/day fresher/intern application
- `GET /api/careers` — Admin-only (`x-admin-pin` header) applicant vault

## Deploying on Vercel

1. Import this GitHub repository in the Vercel Dashboard.
2. Framework preset: **Vite** (configured automatically via `vercel.json`).
3. Add optional Environment Variables in Vercel:
   - `MONGODB_URI` (MongoDB Atlas connection string)
   - `ADMIN_PIN` (default: `MB9814`)
4. Deploy — `/api/*` automatically runs as Express serverless functions alongside the React frontend.
