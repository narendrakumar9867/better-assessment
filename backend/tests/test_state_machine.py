"""
Critical tests: state machine transitions.
These protect the core business rule of the system.
"""


class TestStatusTransitions:
    def test_open_to_investigating(self, client, open_incident):
        resp = client.patch(
            f"/api/incidents/{open_incident['id']}/status",
            json={"status": "INVESTIGATING"},
        )
        assert resp.status_code == 200
        assert resp.get_json()["status"] == "INVESTIGATING"

    def test_investigating_to_resolved_with_postmortem(self, client, postmortem, investigating_incident):
        resp = client.patch(
            f"/api/incidents/{investigating_incident['id']}/status",
            json={"status": "RESOLVED"},
        )
        assert resp.status_code == 200
        data = resp.get_json()
        assert data["status"] == "RESOLVED"
        assert data["resolved_at"] is not None
        assert data["resolution_time_minutes"] is not None

    def test_cannot_resolve_without_postmortem(self, client, investigating_incident):
        """Core rule: no post-mortem = no resolve."""
        resp = client.patch(
            f"/api/incidents/{investigating_incident['id']}/status",
            json={"status": "RESOLVED"},
        )
        assert resp.status_code == 422
        assert "post-mortem" in resp.get_json()["detail"].lower()

    def test_cannot_skip_open_to_resolved(self, client, open_incident):
        """Cannot skip INVESTIGATING state."""
        resp = client.patch(
            f"/api/incidents/{open_incident['id']}/status",
            json={"status": "RESOLVED"},
        )
        assert resp.status_code == 400

    def test_cannot_reopen_resolved_incident(self, client, resolved_incident):
        """RESOLVED is a terminal state."""
        resp = client.patch(
            f"/api/incidents/{resolved_incident['id']}/status",
            json={"status": "OPEN"},
        )
        assert resp.status_code == 400

    def test_cannot_go_resolved_to_investigating(self, client, resolved_incident):
        resp = client.patch(
            f"/api/incidents/{resolved_incident['id']}/status",
            json={"status": "INVESTIGATING"},
        )
        assert resp.status_code == 400

    def test_invalid_status_value(self, client, open_incident):
        resp = client.patch(
            f"/api/incidents/{open_incident['id']}/status",
            json={"status": "CLOSED"},
        )
        assert resp.status_code == 422

    def test_has_postmortem_flag_updates_after_pm_created(self, client, investigating_incident):
        """has_postmortem should be False before, True after post-mortem."""
        before = client.get(f"/api/incidents/{investigating_incident['id']}").get_json()
        assert before["has_postmortem"] is False

        client.post("/api/postmortems/", json={
            "incident_id": investigating_incident["id"],
            "what_happened": "Something broke here",
            "root_cause": "Root cause identified",
            "impact": "Users impacted here",
            "resolution_steps": "Steps we took",
            "lessons_learned": "What we learned",
        })

        after = client.get(f"/api/incidents/{investigating_incident['id']}").get_json()
        assert after["has_postmortem"] is True