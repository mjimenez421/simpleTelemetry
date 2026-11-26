# Satellite Telemetry

A web application for viewing, filtering, creating, and deleting satellite telemetry data. The application consists of a FastAPI backend and a React frontend.

## Project Structure

```text
telemetry-api/
├── backend/
│   ├── app/
│   ├── tests/
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── nginx.conf
└── docker-compose.yml
```

## Backend

The backend is built with FastAPI and provides endpoints for managing telemetry data.

### Setup Virtual Environment

This is intended mostly for development and, more importantly, testing. Deployment should be done via docker-compose.
From the project root:

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

**Linux/macOS:**
```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### Run Tests

From the `backend/` directory, with the virtual environment activated:

```bash
python -m pytest -v
```

### Run the API Locally

From the `backend/` directory, with the virtual environment activated:

```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`.

Swagger documentation: `http://localhost:8000/docs`

## Frontend

The frontend is built with React, TypeScript, and Vite.

### Setup

From the project root:

```bash
cd frontend
npm install
```

### Run Locally

This is intended for live development and testing. To start the development server:

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`.

During local development, Vite proxies API requests to the backend running at `http://localhost:8000`.

To use the frontend locally, start the backend separately (see [Backend](#backend)).

## Deployment

The entire application (frontend and backend) can be deployed using Docker Compose from the project root.
The individual targets of frontend and backend are available.

### Requirements

- Docker
- Docker Compose

### Build the Application

From the project root:

```bash
docker compose build
```

### Run the Application

From the project root:
```bash
docker compose up
```

or in detatched mode
```bash
docker compose up -d
```

### Access the Application

| Component | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000/telemetry |
| Swagger API documentation | http://localhost:8000/docs |

### Stop the Application

```bash
docker compose down
```

## Notes

- Telemetry data is stored in memory and is not persisted across backend restarts.
- The frontend communicates with the backend through an Nginx reverse proxy when deployed using Docker Compose.

## Possible long-term improvements
- Automated UI tests for the frontend
- Improved UI styling, as specified by standard company and/or client requirements
- Update functionality for database.
- Creation of actual database (not in-memory "mock")
- Sphinx or other documentation
- Running tests via docker