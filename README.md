# Mini Application Workflow Tracker

This repository contains a Django backend (Django Ninja) and a React frontend (Vite) implementing a simple application workflow tracker.

## Requirements

- Python 3.10+
- Node.js 18+ and npm

## How to run the backend

1. Open a terminal and go to the `backend` directory:

```bash
cd backend
```

2. Create and activate a virtual environment, install dependencies, run migrations, and start the dev server:

```bash
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The API root will be available at `http://127.0.0.1:8000/api/` and the applications endpoints at `http://127.0.0.1:8000/api/applications/`.

## How to run the frontend

1. Open a terminal and go to the `frontend` directory:

```bash
cd frontend
```

2. Install dependencies and start the Vite dev server:

```bash
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173/` by default and expects the backend at `http://127.0.0.1:8000/api/`.

## How to run migrations

From the `backend` directory (virtualenv activated):

```bash
python manage.py makemigrations
python manage.py migrate
```

If you change models, run `makemigrations` then `migrate` as shown.

## Assumptions made

- Uses SQLite by default for simplicity and assessment convenience. To use PostgreSQL, update `backend/backend_project/settings.py` `DATABASES` and install `psycopg2`.
- No authentication or user accounts are implemented; reviewer actions are available via the API/UI.
- CORS is enabled (`CORS_ALLOW_ALL_ORIGINS = True`) for local development.

## What I would improve with more time

- Add automated tests (backend API + frontend integration tests).
- Add Docker Compose with PostgreSQL for reproducible local/dev environments.
- Add authentication and role-based access (reviewer vs applicant).
- Improve frontend UX (search, pagination, filters) and accessibility.
- Add input validation and better error handling on both client and server.

---
## My Information

- **Name:** Sarah Nyambura Kiiru
- **Email:** kiirusarah222@gmail.com

