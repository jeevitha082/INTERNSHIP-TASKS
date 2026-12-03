# Northstar backend

Express API for account registration, authentication, user identity, and admin-only member listing. Passwords are hashed with bcrypt; the signed JWT is kept in an HttpOnly cookie and is never returned in JSON.

## Source layout

- `src/models/` — one file per MongoDB model (`User.js`).
- `src/routes/` — separate route files for authentication and admin APIs.
- `src/constants/roles.js` and `src/middleware/authorize.js` — role values and role-based access checks.
- `src/utils/password.js` — bcrypt hash and compare operations.
- `src/utils/cookie.js` — HttpOnly cookie set/clear operations.
- `src/utils/jwt.js` — JWT create and verify operations.

## Setup

1. Install Node.js 20.19+ and MongoDB (local or hosted).
2. From this folder, install dependencies: `npm install`.
3. Copy `.env.example` to `.env` and set `MONGODB_URI` and a long random `JWT_SECRET` (at least 32 characters). For production, set `COOKIE_SECURE=true` and use HTTPS.
4. Start the API: `npm run dev`.
5. In another terminal, start the frontend from `../my-react-app` with `npm run dev`.

## Routes

| Method | Route | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Create a member account |
| POST | `/api/auth/login` | Public | Verify email/password and set the HttpOnly cookie |
| GET | `/api/auth/me` | Signed in | Return the current user |
| POST | `/api/auth/logout` | Public | Clear the session cookie |
| GET | `/api/admin/users` | Admin | List up to 100 member accounts |
| GET | `/api/health` | Public | Health check |

New registrations always receive the `user` role. To create the first administrator, set `ADMIN_NAME`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD` in `.env`, then run `npm run seed:admin`. The command only creates a new account and will not change an existing user.
