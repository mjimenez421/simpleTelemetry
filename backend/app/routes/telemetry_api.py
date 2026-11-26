from fastapi import APIRouter, HTTPException, status, Response, Query

from app.models import TelemetryCreate
from app.database import TelemetryDatabase
from app.services import TelemetryService

router = APIRouter(prefix="/telemetry", tags=["Telemetry"])

# Instantiate storage and service
database = TelemetryDatabase()
service = TelemetryService(database)

@router.get("/")
@router.get("", include_in_schema=False)
def get_telemetry(
    satelliteId: str | None = None,
    status_filter: str | None = Query(default=None, alias="status"),
):
    return service.get_all(
        satellite_id=satelliteId,
        status=status_filter,
    )

@router.post("", status_code=status.HTTP_201_CREATED)
def create_telemetry(entry: TelemetryCreate):
    return service.create(entry.model_dump(mode="json"))

@router.get("/{id}")
def get_telemetry_by_id(id: str):
    try:
        return service.get_by_id(id)
    except ValueError as exc:
        raise HTTPException(
            status_code=404,
            detail=str(exc),
        )

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_telemetry(id: str):
    try:
        service.delete(id)
    except ValueError as exc:
        raise HTTPException(
            status_code=404,
            detail=str(exc),
        )

    return Response(status_code=204)