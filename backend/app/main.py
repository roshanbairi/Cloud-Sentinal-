
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="CloudOps Sentinel API",
    description="Cloud infrastructure monitoring backend",
    version="1.0.0"
)

# Allow the React frontend to communicate with this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "CloudOps Sentinel"
    }


# Monitoring metrics endpoint
@app.get("/api/metrics")
def get_metrics():
    return {
        "cpu_usage": 65,
        "memory_usage": 78,
        "disk_usage": 42,
        "active_servers": 8
    }


# Server inventory endpoint
@app.get("/api/servers")
def get_servers():
    return [
        {
            "id": 1,
            "hostname": "web-server-01",
            "ip_address": "10.0.1.10",
            "cpu": 65,
            "memory": 72,
            "status": "Running"
        },
        {
            "id": 2,
            "hostname": "database-server-01",
            "ip_address": "10.0.1.20",
            "cpu": 82,
            "memory": 88,
            "status": "Warning"
        },
        {
            "id": 3,
            "hostname": "app-server-01",
            "ip_address": "10.0.1.30",
            "cpu": 38,
            "memory": 54,
            "status": "Running"
        }
    ]
