# CloudOps Sentinel

A web-based dashboard for monitoring server health and managing basic server operations.

CloudOps Sentinel is a personal project I'm building to understand how cloud infrastructure monitoring works and how a frontend, backend API, and database fit together in a real application.

The project currently uses simulated infrastructure metrics, with server information stored in PostgreSQL. The next step is to connect it with AWS services and work towards real-time monitoring.

## Current Features

- Dashboard showing CPU, memory, disk, and server statistics.
- Server list with hostname, IP address, and status.
- Add a new server through the dashboard.
- Delete an existing server.
- FastAPI backend to handle API requests.
- PostgreSQL database for storing server information.
- React frontend connected to the backend API.

## Tech Stack

| Part | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| API testing | FastAPI Swagger UI |
| Version control | Git and GitHub |

## Project Structure

```text
cloudops-sentinel/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models.py
│   │   └── schemas.py
│   │
│   ├── .env
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
├── .gitignore
└── README.md
```

## Running the Project Locally

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
cd cloudops-sentinel
```

### 2. Set up the database

Install PostgreSQL and create a database named:

```sql
CREATE DATABASE cloudops_sentinel;
```

The backend uses SQLAlchemy to connect to PostgreSQL. Make sure your PostgreSQL service is running before starting the backend.

### 3. Configure the backend

Open a terminal in the project root and create a virtual environment:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

Install the Python dependencies:

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory:

```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5433/cloudops_sentinel
```

Change the username, password, and port according to your PostgreSQL configuration.

Start the backend:

```bash
python -m uvicorn app.main:app --reload
```

The API will be available at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Check API health |
| GET | `/api/metrics` | Get dashboard metrics |
| GET | `/api/servers` | Retrieve all servers |
| POST | `/api/servers` | Add a server |
| DELETE | `/api/servers/{server_id}` | Delete a server |

## Current Project Status

The basic application and database integration are working.

At this stage, the dashboard displays sample infrastructure metrics. Server records are stored in PostgreSQL and can be added, viewed, and deleted through the application.

Real infrastructure monitoring and AWS integration are not implemented yet.

## Planned Improvements

- [ ] Connect AWS EC2 instances.
- [ ] Collect real metrics using Amazon CloudWatch.
- [ ] Add CPU and memory usage monitoring.
- [ ] Implement server health checks.
- [ ] Add alerts for high resource usage.
- [ ] Introduce user authentication and role-based access.
- [ ] Containerize the application using Docker.
- [ ] Explore deployment using AWS services.
- [ ] Add CI/CD automation.


**Project:** CloudOps Sentinel  
**Status:** In Progress