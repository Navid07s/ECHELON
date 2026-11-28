# ECHELON Website

React + Vite frontend and Node.js + Express + MongoDB backend for the ECHELON corporate website and admin dashboard.

## Project structure

- `frontend/` — public single-page website and admin interface
- `backend/` — Express API, authentication, enquiry management, and site settings

## Run the backend

1. Open a terminal in `backend/`.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill in your own MongoDB URI, JWT secret, and admin credentials.
4. Run `npm run dev` (or `npm start`).

The API defaults to `http://localhost:5000`.

## Run the frontend

1. Open another terminal in `frontend/`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite.

## Important notes

- The frontend currently calls the API at `http://localhost:5000`.
- Public enquiries are submitted through `POST /api/contact` and saved by the backend's Contact model.
- Admin enquiry listing, status updates, and deletion require an admin token.
- Admin company settings use `/api/settings`.
- Do not commit or share `.env`; use `.env.example` as a template.
- `node_modules/` and build output are intentionally excluded. Recreate dependencies with `npm install`.
- No database records or live credentials are included in this cleaned copy.
