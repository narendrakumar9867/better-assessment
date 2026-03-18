class TestCreatePostMortem:
    def test_create_success(self, client, investigating_incident):
        resp = client.post("/api/postmortems/", json={
            "incident_id": investigating_incident["id"],
            "what_happened": "Deploy caused outage",
            "root_cause": "Null pointer in payment code",
            "impact": "1000 users for 15 min",
            "resolution_steps": "Rolled back deploy",
            "lessons_learned": "Add null checks",
        })
        assert resp.status_code == 201
        data = resp.get_json()
        assert data["incident_id"] == investigating_incident["id"]
        assert data["action_items"] == []

    def test_cannot_create_on_open_incident(self, client, open_incident):
        resp = client.post("/api/postmortems/", json={
            "incident_id": open_incident["id"],
            "what_happened": "Something happened",
            "root_cause": "Some root cause here",
            "impact": "Some impact here",
            "resolution_steps": "Steps taken here",
            "lessons_learned": "Lessons learned here",
        })
        assert resp.status_code == 422

    def test_cannot_create_duplicate(self, client, postmortem, investigating_incident):
        resp = client.post("/api/postmortems/", json={
            "incident_id": investigating_incident["id"],
            "what_happened": "Again",
            "root_cause": "Again root cause",
            "impact": "Again impact here",
            "resolution_steps": "Again steps here",
            "lessons_learned": "Again lessons here",
        })
        assert resp.status_code == 409

    def test_missing_fields(self, client, investigating_incident):
        resp = client.post("/api/postmortems/", json={
            "incident_id": investigating_incident["id"],
            "what_happened": "Something happened here",
        })
        assert resp.status_code == 422


class TestGetPostMortem:
    def test_get_existing(self, client, postmortem, investigating_incident):
        resp = client.get(f"/api/postmortems/{investigating_incident['id']}")
        assert resp.status_code == 200
        assert resp.get_json()["id"] == postmortem["id"]

    def test_get_not_found(self, client, open_incident):
        resp = client.get(f"/api/postmortems/{open_incident['id']}")
        assert resp.status_code == 404


class TestUpdatePostMortem:
    def test_update_field(self, client, postmortem):
        resp = client.put(f"/api/postmortems/{postmortem['id']}", json={
            "lessons_learned": "Updated: always have a staging rollback plan",
        })
        assert resp.status_code == 200
        assert "staging rollback" in resp.get_json()["lessons_learned"]