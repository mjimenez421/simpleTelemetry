from datetime import datetime
from pydantic import BaseModel, Field, field_validator

"""
For the creation of a telemetry entry. Contains basic validation of timestamp
"""
class TelemetryCreate(BaseModel):
    satelliteId: str = Field(min_length=1)
    timestamp: datetime
    altitude: float = Field(gt=0)
    velocity: float = Field(gt=0)
    status: str = Field(min_length=1)

    @field_validator("timestamp", mode="before")
    @classmethod
    def validate_timestamp(cls, value):
        if not isinstance(value, str):
            raise ValueError("timestamp must be an ISO 8601 string")

        try:
            datetime.fromisoformat(value.replace("Z", "+00:00"))
        except ValueError:
            raise ValueError("timestamp must be a valid ISO 8601 datetime")

        return value

"""
For returning a stored telemetry entry
"""
class TelemetryEntry(TelemetryCreate):
    id: str