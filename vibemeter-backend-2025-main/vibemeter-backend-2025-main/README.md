# VibeMeter Backend

FastAPI backend for the VibeMeter employee engagement application. The
application uses PostgreSQL, Redis, and Groq/Gemini API keys.

## Requirements

- Docker Compose, or Python 3.10+ and PostgreSQL
- API keys for Groq and Gemini
- SMTP credentials to send verification emails

## Run with Docker Compose

1. Copy `.env.example` to `.env`.
2. Replace the `SECRET_KEY`, Groq and Gemini API-key placeholders. Configure
   the SMTP values if using email verification. Do not commit `.env`.
3. Run:

   ```console
   docker compose up --build
   ```

The API listens on port 8000, with interactive documentation at
`http://localhost:8000/docs`. Compose starts PostgreSQL and Redis for local
development. Its database credentials are for local development only.

For local Python development, use the same `.env`, start just the data services
with `docker compose up -d db redis`, install `requirements.txt` in a virtual
environment, and run:

```console
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The local `.env.example` database URL targets PostgreSQL on `localhost`.

## Configuration

`DATABASE_URL` must point to PostgreSQL because the database schema uses
PostgreSQL array columns. `SECRET_KEY`, `GROQ_API_KEY`, and `GEMINI_API_KEY` are
required by the application. SMTP configuration is needed for verification
email. The example sets `ENV=development`, which prints verification tokens to
the server log instead of emailing them; do not use that mode in production.

## Checks

Run the configured backend linters with:

```console
make lint
```

No automated backend test suite is currently included.
