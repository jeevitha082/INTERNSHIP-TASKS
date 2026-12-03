# Northstar authentication app

The project is split into two independent applications:

- `my-react-app/` — React + Vite frontend.
- `backend/` — Express API, MongoDB user model, and authentication middleware.

## Run locally

1. Start MongoDB.
2. In `backend/`, run `npm install`, copy `.env.example` to `.env`, set `JWT_SECRET` and `MONGODB_URI`, then run `npm run dev`.
3. In `my-react-app/`, run `npm install` and `npm run dev`.
4. Open the Vite URL (usually `http://localhost:5173`). Vite proxies `/api` requests to the backend on port `5000`.

See [`backend/README.md`](./backend/README.md) for API routes and admin setup.
