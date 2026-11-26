from app.database import TelemetryDatabase

"""
Connection to the database. This is not a true CRUD setup as it does not have update functionality
"""
class TelemetryService:
    def __init__(self, database: TelemetryDatabase):
        self.database = database

    """
    For fetching all entries, with or without a status and/or satelliteId filter
    """
    def get_all(self, satellite_id=None, status=None):
        return self.database.filter(
            satellite_id=satellite_id,
            status=status,
        )

    """
    For fetching a singular entry
    """
    def get_by_id(self, telemetry_id: str):
        entry = self.database.get_by_id(telemetry_id)

        if entry is None:
            raise ValueError("Telemetry entry not found")

        return entry

    """
    For creating an entry
    """
    def create(self, entry: dict):
        return self.database.create(entry)

    """
    For deleting a specific entry
    """
    def delete(self, telemetry_id: str):
        deleted = self.database.delete(telemetry_id)

        if deleted is None:
            raise ValueError("Telemetry entry not found")

        return deleted