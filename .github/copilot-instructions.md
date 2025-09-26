## Purpose

This file gives actionable, repo-specific guidance for AI coding agents working on the flight-booking backend (Express + Mongoose). Keep suggestions concrete and tied to existing files and patterns.

## Quick facts
- Language: JavaScript (CommonJS, "type": "commonjs" in `package.json`).
- Frameworks: Express, Mongoose. Auth uses JWT and password hashing via `bcryptjs`.
- Entrypoint: `backend/src/server.js` (listen port from `process.env.PORT` or 3000).
- Required env vars: `MONGO_URI`, `JWT_SECRET`. Many routes expect an auth header `Authorization: Bearer <token>`.

## How to run (notes for editors / agents)
- There is no `start` script in `package.json`. From repository root you can run:

  node backend/src/server.js

- Ensure environment variables are set (for local testing, set them in your shell or a `.env` file at the repository root):
  - MONGO_URI — MongoDB connection string
  - JWT_SECRET — secret for signing/verifying tokens

## High-level architecture
- Single Express app in `backend/src/server.js` that mounts route modules:
  - `./routes/auth` — registration/login (creates JWTs, hashes passwords)
  - `./routes/users`, `./routes/flights`, `./routes/bookings` — domain endpoints
  - `./config/db.js` — connects to MongoDB with Mongoose
- Authentication middleware: `./middleware/authMiddleware.js` verifies JWT and sets `req.user = { id }`.
- Models: `./models/User.js`, `./models/Flight.js`, `./models/Booking.js` (Mongoose schemas)

## Important patterns and conventions (use these when editing or adding code)
- CommonJS require/exports everywhere (do not convert files to ES modules).
- Auth header format: `Authorization: Bearer <token>`; token payload includes `{ id: <userId> }` and expires in 1 hour (see `routes/auth.js`).
- Booking flow that must remain atomic: `routes/bookings.js` uses `findOneAndUpdate` to decrement `availableSeats` only when enough seats exist. Preserve that pattern for seat allocation to avoid race conditions.
  - Example (existing code): findOneAndUpdate({_id: flightId, availableSeats: {$gte: seats}}, {$inc: {availableSeats: -seats}}, {new: true})
- Passwords are hashed with `bcryptjs` before saving. Login uses `bcrypt.compare`.
- Models include lightweight metadata fields; follow current schemas when adding fields.

## Error handling & gaps to be aware of
- Routes tend to directly return `res.status(...).json({ msg: '...' })` on error. `server.js` attempts to load `./middleware/errorHandler` but that file is not present in the repository — do not assume a global error handler exists unless you add one.
- Many routes return compact JSON payloads (e.g., `{ token }`, `{ booking }`). Keep response shapes consistent with existing endpoints when modifying behavior.

## Integration points and side effects
- MongoDB is the primary external integration (connection in `config/db.js`). Tests or local runs require a reachable `MONGO_URI`.
- The bookings route contains a comment about sending a confirmation email. There is no email provider configured — if you add emails, document credentials and where they live.

## Developer workflows and missing scripts
- There are no tests or lint scripts in `package.json`. When proposing changes that add new scripts (start/test/lint), prefer adding them to the root `package.json` and keep CommonJS compatibility.
- Suggested local-run checklist for agents proposing interactive changes:
  1. Ensure `.env` or shell has `MONGO_URI` and `JWT_SECRET`.
  2. Run the server with `node backend/src/server.js` and test endpoints (e.g. `POST /api/auth/register`, `POST /api/auth/login`, then protected `POST /api/bookings`).

## Files to inspect for context when making edits
- `backend/src/server.js` — app setup and route mounts
- `backend/src/config/db.js` — mongoose connect
- `backend/src/middleware/authMiddleware.js` — JWT verification
- `backend/src/routes/auth.js` — register/login flows and token creation
- `backend/src/routes/bookings.js` — booking flow and atomic seat decrement
- `backend/src/models/*.js` — data schemas (User, Flight, Booking)

## When opening a PR, include
- A description of the change and the reason (e.g., fix race condition in bookings, add global error handler).
- Which env vars the change needs and any new required secrets.
- Any backwards-incompatible changes to JSON response shapes.

If anything here is unclear or you'd like me to expand a section (examples, run commands, or add a start script), say which part and I'll iterate.
