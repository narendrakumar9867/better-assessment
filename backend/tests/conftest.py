import pytest
from app.main import create_app
from app.db.session import db as _db


@pytest.fixture(scope="session")
def app():
    """Create test Flask app with in-memory SQLite DB."""
    test_app = create_app()
    test_app.config.update({
        "TESTING": True,
        "SQLALCHEMY_DATABASE_URI": "sqlite:///:memory:",
    })
    with test_app.app_context():
        _db.create_all()
        yield test_app
        _db.drop_all()


@pytest.fixture(scope="function")
def client(app):
    """Flask test client."""
    return app.test_client()


@pytest.fixture(scope="function", autouse=True)
def clean_db(app):
    """Wipe all tables between each test."""
    with app.app_context():
        yield
        _db.session.remove()
        for table in reversed(_db.metadata.sorted_tables):
            _db.session.execute(table.delete())
        _db.session.commit()


# ── Shared helper fixtures ──────────────────────────────────────────────────

@pytest.fixture
def open_incident(client):
    resp = client.post("/api/incidents/", json={
        "title": "Test incident title",
        "description": "Detailed description of the incident",
        "severity": "P1",
        "affected_service": "auth-service",
    })
    assert resp.status_code == 201
    return resp.get_json()


@pytest.fixture
def investigating_incident(client, open_incident):
    resp = client.patch(
        f"/api/incidents/{open_incident['id']}/status",
        json={"status": "INVESTIGATING"},
    )
    assert resp.status_code == 200
    return resp.get_json()


@pytest.fixture
def postmortem(client, investigating_incident):
    resp = client.post("/api/postmortems/", json={
        "incident_id": investigating_incident["id"],
        "what_happened": "Service went down due to bad deploy",
        "root_cause": "Missing null check in payment handler",
        "impact": "500 users affected for 20 minutes",
        "resolution_steps": "Rolled back deploy v2.1",
        "lessons_learned": "Need better staging env parity",
    })
    assert resp.status_code == 201
    return resp.get_json()


@pytest.fixture
def resolved_incident(client, postmortem, investigating_incident):
    resp = client.patch(
        f"/api/incidents/{investigating_incident['id']}/status",
        json={"status": "RESOLVED"},
    )
    assert resp.status_code == 200
    return resp.get_json()