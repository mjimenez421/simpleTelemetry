from uuid import uuid4

"""
A "mock" database (in-memory). Would be removed/updated for a connection to an actual, external database.
NOTE: said database could be spun up/down as part of the docker-compose at root, or could be entirely separate.
"""
class TelemetryDatabase:
    def __init__(self):
        self._data: dict[str, dict] = {}

    def get_all(self):
        return list(self._data.values())

    def get_by_id(self, telemetry_id: str):
        return self._data.get(telemetry_id)

    def create(self, entry: dict):
        telemetry_id = str(uuid4())

        stored_entry = {
            **entry,
            "id": telemetry_id,
        }

        self._data[telemetry_id] = stored_entry
        return stored_entry

    def delete(self, telemetry_id: str):
        return self._data.pop(telemetry_id, None)

    def filter(self, satellite_id=None, status=None):
        entries = self.get_all()

        if satellite_id is not None:
            entries = [
                entry for entry in entries
                if entry["satelliteId"] == satellite_id
            ]

        if status is not None:
            entries = [
                entry for entry in entries
                if entry["status"].lower() == status.lower()
            ]

        return entries

    def clear(self):
        self._data.clear()