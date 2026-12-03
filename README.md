# DeployStart

A small React frontend and Express backend to practise deployment. The backend
has only two routes, and the frontend has one homepage.

## Run locally

Start the backend in one terminal:

```sh
cd server
npm install
npm run dev
```

Start the frontend in another terminal:

```sh
cd client
npm install
npm run dev
```

Open the local URL printed by Vite. Its development proxy sends `/api` requests
to the backend at `http://localhost:3000`.

## Backend routes

- `GET /` — a welcome message
- `GET /api/health` — the server status shown on the homepage

## Deploy

Deploy `server` as a Node.js service. Use `npm install` to install dependencies
and `npm start` to start it. The service reads the port from `PORT`.

Deploy `client` as a static site. Use `npm install` to install dependencies,
`npm run build` to build it, and publish the `dist` folder. Set the frontend
build environment variable `VITE_API_URL` to the deployed backend's base URL
(for example, `https://your-backend.example.com`, without a trailing slash).
The backend allows cross-origin requests so the separately deployed frontend
can reach it.
