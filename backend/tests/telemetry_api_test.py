import pytest
from uuid import uuid4
from fastapi.testclient import TestClient

from app.main import app
from app.routes.telemetry_api import database

client = TestClient(app)


@pytest.fixture(autouse=True)
def reset_storage():
    database.clear()
    yield
    database.clear()


def sample_entry(**overrides):
    entry = {
        "satelliteId": "SAT-001",
        "timestamp": "2026-11-25T10:00:00Z",
        "altitude": 550.5,
        "velocity": 7.8,
        "status": "healthy",
    }
    entry.update(overrides)
    return entry


# -------------------------
# POST /telemetry
# -------------------------

def test_create_telemetry():
    response = client.post("/telemetry", json=sample_entry())

    assert response.status_code == 201

    data = response.json()
    assert data["satelliteId"] == "SAT-001"
    assert data["altitude"] == 550.5
    assert data["velocity"] == 7.8
    assert data["status"] == "healthy"
    assert "id" in data


@pytest.mark.parametrize(
    "field,value",
    [
        ("altitude", -1),
        ("altitude", 0),
        ("velocity", -1),
        ("velocity", 0),
        ("timestamp", "not-a-date"),
    ],
)
def test_create_invalid_telemetry(field, value):
    payload = sample_entry(**{field: value})

    response = client.post("/telemetry", json=payload)

    assert response.status_code == 422


# -------------------------
# GET /telemetry
# -------------------------

def test_get_all_telemetry():
    client.post("/telemetry", json=sample_entry())
    client.post(
        "/telemetry",
        json=sample_entry(satelliteId="SAT-002"),
    )

    response = client.get("/telemetry")

    assert response.status_code == 200
    assert len(response.json()) == 2


def test_filter_by_satellite_id():
    client.post("/telemetry", json=sample_entry())
    client.post(
        "/telemetry",
        json=sample_entry(satelliteId="SAT-002"),
    )

    response = client.get(
        "/telemetry",
        params={"satelliteId": "SAT-001"},
    )

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["satelliteId"] == "SAT-001"


def test_filter_by_status():
    client.post("/telemetry", json=sample_entry())
    client.post(
        "/telemetry",
        json=sample_entry(status="critical"),
    )

    response = client.get(
        "/telemetry",
        params={"status": "critical"},
    )

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["status"] == "critical"


def test_filter_by_satellite_and_status():
    client.post("/telemetry", json=sample_entry())
    client.post(
        "/telemetry",
        json=sample_entry(status="critical"),
    )
    client.post(
        "/telemetry",
        json=sample_entry(satelliteId="SAT-002", status="critical"),
    )

    response = client.get(
        "/telemetry",
        params={
            "satelliteId": "SAT-001",
            "status": "critical",
        },
    )

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["satelliteId"] == "SAT-001"
    assert response.json()[0]["status"] == "critical"


# -------------------------
# GET /telemetry/{id}
# -------------------------

def test_get_telemetry_by_id():
    create_response = client.post(
        "/telemetry",
        json=sample_entry(),
    )

    telemetry_id = create_response.json()["id"]

    response = client.get(f"/telemetry/{telemetry_id}")

    assert response.status_code == 200
    assert response.json()["id"] == telemetry_id


def test_get_nonexistent_telemetry():
    response = client.get("/telemetry/nonexistent")

    assert response.status_code == 404


# -------------------------
# DELETE /telemetry/{id}
# -------------------------

def test_delete_telemetry():
    create_response = client.post(
        "/telemetry",
        json=sample_entry(),
    )

    telemetry_id = create_response.json()["id"]

    response = client.delete(f"/telemetry/{telemetry_id}")

    assert response.status_code == 204

    # Verify the entry is no longer available
    get_response = client.get(f"/telemetry/{telemetry_id}")
    assert get_response.status_code == 404


def test_delete_nonexistent_telemetry():
    response = client.delete("/telemetry/nonexistent")

    assert response.status_code == 404