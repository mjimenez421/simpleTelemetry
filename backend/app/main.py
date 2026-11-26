# main.py
from fastapi import FastAPI

from app.routes.telemetry_api import router as telemetry_router

app = FastAPI(
    title="Satellite Telemetry API",
    description="API for managing satellite telemetry data",
    version="1.0.0",
)

app.include_router(telemetry_router)
