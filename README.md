# LeadGen Pro — Local Development

This repository contains a full-stack lead generation app (client + server).

## Prerequisites
- Node.js (14+)
- npm
- MongoDB (local or Atlas)

## Setup
1. Clone the repository and open a terminal in the project root.

2. Server setup

```bash
cd server
npm install
# create .env file with content (example):
# MONGODB_URI=mongodb://127.0.0.1:27017/leadgen
# ADMIN_USER=admin@example.com
# ADMIN_PASS=yourpassword
# JWT_SECRET=some_long_secret
```

3. Client setup

```bash
cd ../client
npm install
# Optional: create .env with VITE_API_URL if your server isn't at the default:
# VITE_API_URL=http://localhost:5000/api
```

## Populate sample data (optional)
From the `server` folder:

```bash
node scripts/seed.js
```

The script inserts sample projects and clients only when collections are empty.

## Run the app
Open two terminals:

1) Start the server

```bash
cd server
npm start
# or use nodemon for auto-restart during development
# npx nodemon index.js
```

2) Start the client (Vite)

```bash
cd client
npm run dev
```

Open the app in your browser (default Vite port):
- Client: http://localhost:5173
- Admin panel: http://localhost:5173/admin/login

## Notes
- The server uses cookie-based auth (httpOnly cookie). Admin credentials are configured via `ADMIN_USER` and `ADMIN_PASS` in the server `.env` file.
- The client expects the server API at `VITE_API_URL` (defaults to http://localhost:5000/api).
- To protect admin endpoints, the server verifies the cookie's JWT. You can add middleware to require authentication for POST/PUT/DELETE endpoints.

## Troubleshooting
- If you see static sample data on the homepage, make sure the server is running and `GET /api/projects` returns data (use Postman or curl).
- Check `server/.env` and `client/.env` values if you host server elsewhere.

If you'd like, I can add:
- An auth middleware to protect admin endpoints, or
- A small health check endpoint to verify server + DB connectivity for the client.
