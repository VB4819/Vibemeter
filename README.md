# VibeMeter

VibeMeter is an employee engagement dashboard with a React/TypeScript frontend
and a FastAPI backend. The backend uses PostgreSQL, Groq, and Gemini.

## Requirements

- Python 3.10 or newer
- Node.js 20 or newer
- pnpm 10 (the frontend's `package.json` pins the package manager version)
- Docker Compose, for the PostgreSQL and Redis services
- Groq and Gemini API keys for the AI-backed features

## Quick start

### Backend

1. Copy `vibemeter-backend-2025-main/vibemeter-backend-2025-main/.env.example`
   to `.env` in that backend directory.
2. Set `SECRET_KEY`, `GROQ_API_KEY`, and `GEMINI_API_KEY` in `.env`. Configure
   the SMTP values too if you want to use email verification. Never commit the
   resulting `.env` file.
3. From the backend directory, start the services:

   ```console
   docker compose up --build
   ```

The API is available at `http://localhost:8000`; its OpenAPI docs are at
`http://localhost:8000/docs`. Docker Compose starts PostgreSQL and Redis for
local development.

To run the backend outside Docker, start the database services with
`docker compose up -d db redis`, create and activate a Python virtual
environment, install `requirements.txt`, and run:

```console
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

### Frontend

1. Copy
   `vibemeter-frontend-2025-main/vibemeter-frontend-2025-main/.env.template`
   to `.env` in that frontend directory. The template points at the local API.
2. From the frontend directory, run:

   ```console
   pnpm install --frozen-lockfile
   pnpm dev
   ```

The frontend is available at `http://localhost:5173`.

## Development checks

Run the frontend checks from its directory:

```console
pnpm run lint
pnpm run build
```

Run the backend linter from its directory with the dependencies installed:

```console
make lint
```

There are no automated test suites configured in the frontend or backend yet.

## Repository layout

- `vibemeter-frontend-2025-main/vibemeter-frontend-2025-main/` - React,
  TypeScript, and Vite application.
- `vibemeter-backend-2025-main/vibemeter-backend-2025-main/` - FastAPI
  application, data, and Docker Compose configuration.

## License

The upstream README says the project is MIT-licensed, but the upstream
repository did not include a `LICENSE` file. This fork does not claim a license;
please confirm licensing with the upstream maintainers before redistributing
the code.
