import pytest


class TestCreateIncident:
    def test_create_success(self, client):
        resp = client.post("/api/incidents/", json={
            "title": "Database connection failure",
            "description": "Primary DB is rejecting all connections",
            "severity": "P0",
            "affected_service": "payments-api",
        })
        assert resp.status_code == 201
        data = resp.get_json()
        assert data["title"] == "Database connection failure"
        assert data["status"] == "OPEN"
        assert data["has_postmortem"] is False
        assert data["resolved_at"] is None

    def test_create_missing_field(self, client):
        resp = client.post("/api/incidents/", json={
            "title": "No severity here",
            "description": "Some description text here",
            "affected_service": "api",
        })
        assert resp.status_code == 422

    def test_create_invalid_severity(self, client):
        resp = client.post("/api/incidents/", json={
            "title": "Bad severity test",
            "description": "Some description text here",
            "severity": "CRITICAL",
            "affected_service": "api",
        })
        assert resp.status_code == 422

    def test_create_title_too_short(self, client):
        resp = client.post("/api/incidents/", json={
            "title": "Hi",
            "description": "Some description text here",
            "severity": "P1",
            "affected_service": "api",
        })
        assert resp.status_code == 422


class TestGetIncidents:
    def test_list_all(self, client, open_incident):
        resp = client.get("/api/incidents/")
        assert resp.status_code == 200
        assert len(resp.get_json()) >= 1

    def test_filter_by_status(self, client, open_incident):
        resp = client.get("/api/incidents/?status=OPEN")
        assert resp.status_code == 200
        data = resp.get_json()
        assert all(i["status"] == "OPEN" for i in data)

    def test_filter_by_severity(self, client, open_incident):
        resp = client.get("/api/incidents/?severity=P1")
        assert resp.status_code == 200
        data = resp.get_json()
        assert all(i["severity"] == "P1" for i in data)

    def test_get_single(self, client, open_incident):
        resp = client.get(f"/api/incidents/{open_incident['id']}")
        assert resp.status_code == 200
        assert resp.get_json()["id"] == open_incident["id"]

    def test_get_not_found(self, client):
        resp = client.get("/api/incidents/99999")
        assert resp.status_code == 404


class TestDeleteIncident:
    def test_delete_open_incident(self, client, open_incident):
        resp = client.delete(f"/api/incidents/{open_incident['id']}")
        assert resp.status_code == 200

    def test_delete_investigating_incident_fails(self, client, investigating_incident):
        resp = client.delete(f"/api/incidents/{investigating_incident['id']}")
        assert resp.status_code == 400