# VibeMeter Frontend

React, TypeScript, and Vite frontend for the VibeMeter employee engagement
application.

## Requirements

- Node.js 20 or newer
- pnpm 10
- The VibeMeter backend running at `http://localhost:8000` for API-backed pages

## Local development

From this directory, copy `.env.template` to `.env`, install the locked
dependencies, and start the development server:

```console
pnpm install --frozen-lockfile
pnpm dev
```

The frontend is served at `http://localhost:5173`. Set `VITE_BACKEND_URL` in
`.env` to the backend base URL if it is not running locally.

## Available scripts

- `pnpm dev` - Start Vite's development server.
- `pnpm run lint` - Run ESLint and check formatting with Prettier.
- `pnpm run build` - Type-check and create the production build in `dist/`.
- `pnpm run preview` - Serve the production build locally.

There is no frontend test script configured yet.
