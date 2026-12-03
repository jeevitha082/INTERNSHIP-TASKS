# Northstar frontend

The React/Vite frontend lives in this folder. The Express/MongoDB API is in the sibling `../backend` folder.

## Run locally

1. Configure and start the backend using the instructions in [`../backend/README.md`](../backend/README.md).
2. Install frontend dependencies with `npm install`.
3. Start the frontend with `npm run dev`.

Vite proxies `/api` requests to `http://localhost:5000` during development. Authentication requests include credentials so the server can set and read the HttpOnly session cookie.
