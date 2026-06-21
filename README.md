# GuestPulse (Trishul Eco-Homestays — Guest Review Sentiment Classifier)

GuestPulse is an AI-powered review intelligence platform that analyzes guest feedback through sentiment classification, theme detection, and automated response generation.

A staff-facing web tool that takes raw guest reviews (single or batch, one per
line), and returns sentiment, a primary theme tag, and a suggested management
response for each — powered by an LLM.

## Architecture

```
                ┌───────────────────────┐
                │   Browser (Staff)     │
                └───────────┬───────────┘
                            │ HTTPS
                ┌───────────▼───────────┐
                │  frontend/ (Next.js)  │  Port 3000
                │  App Router + Tailwind│
                └───────────┬───────────┘
                            │ REST (JSON) — fetch('/api/...')
                ┌───────────▼───────────┐
                │  backend/ (FastAPI)   │  Port 8000
                │  /reviews endpoints   │
                │  LLM service layer    │──────► Anthropic / OpenAI API
                └───────────┬───────────┘
                            │ SQLAlchemy / asyncpg
                ┌───────────▼───────────┐
                │ database/ (Postgres)  │  Port 5432
                │  reviews table        │
                └────────────────────────┘
```

All three services are orchestrated locally with `docker-compose.yml`.

## Tech Stack

| Layer       | Technology                          |
|-------------|--------------------------------------|
| Frontend    | Next.js 14 (App Router), React, Tailwind CSS |
| Backend     | FastAPI (Python), Pydantic, SQLAlchemy |
| Database    | PostgreSQL 16                        |
| LLM         | Claude API (Anthropic) via backend service layer |
| Dev tooling | Docker Compose, VS Code, Claude Code |

## Folder Structure

```
trishul-review-classifier/
├── frontend/                # Next.js app
│   ├── app/
│   │   ├── page.jsx         # Home
│   │   ├── about/page.jsx
│   │   ├── login/page.jsx
│   │   └── dashboard/page.jsx   # The review classifier tool (core feature)
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Card.jsx
│   │   ├── Footer.jsx
│   │   └── ui/               # Component library (Week 3)
│   │       ├── Button.jsx
│   │       ├── Input.jsx
│   │       ├── Modal.jsx
│   │       ├── Toast.jsx
│   │       ├── Loader.jsx
│   │       └── index.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── Dockerfile
├── backend/                  # FastAPI app
│   ├── app/
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── crud.py
│   │   ├── llm_service.py
│   │   └── routers/
│   │       └── reviews.py
│   ├── requirements.txt
│   ├── .env.example
│   └── Dockerfile
├── database/
│   └── init.sql              # Schema bootstrap
├── docker-compose.yml
└── README.md
```

## Core Feature (AI-03 Deliverable)

`POST /api/reviews/classify` accepts one or more raw review strings and
returns, per review:

1. `sentiment` — positive / neutral / negative
2. `theme` — food / host / location / cleanliness / value / experience
3. `suggested_response` — one-line reply a staff member can send/adapt

Results are persisted to Postgres and rendered in a table on
`/dashboard` in the frontend.

## Running Locally

```bash
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend docs (Swagger): http://localhost:8000/docs
- Postgres: localhost:5432 (user/db: see `.env.example`)

## Status

Scaffold generated. See `SETUP_GUIDE.md` for the full step-by-step build
guide (Week 2 + Week 3 tasks mapped onto this project).

