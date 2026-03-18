from datetime import date, timedelta


FUTURE_DATE = (date.today() + timedelta(days=30)).isoformat()


class TestCreateActionItem:
    def test_create_success(self, client, postmortem):
        resp = client.post("/api/action-items/", json={
            "postmortem_id": postmortem["id"],
            "description": "Add monitoring alerts for DB connections",
            "owner": "platform-team",
            "due_date": FUTURE_DATE,
        })
        assert resp.status_code == 201
        data = resp.get_json()
        assert data["is_completed"] is False
        assert data["owner"] == "platform-team"

    def test_missing_fields(self, client, postmortem):
        resp = client.post("/api/action-items/", json={
            "postmortem_id": postmortem["id"],
            "description": "Missing owner and date",
        })
        assert resp.status_code == 422

    def test_invalid_postmortem(self, client):
        resp = client.post("/api/action-items/", json={
            "postmortem_id": 99999,
            "description": "This should fail",
            "owner": "team",
            "due_date": FUTURE_DATE,
        })
        assert resp.status_code == 404


class TestCompleteActionItem:
    def test_complete_success(self, client, postmortem):
        create = client.post("/api/action-items/", json={
            "postmortem_id": postmortem["id"],
            "description": "Fix the bug",
            "owner": "backend-team",
            "due_date": FUTURE_DATE,
        })
        item_id = create.get_json()["id"]
        resp = client.patch(f"/api/action-items/{item_id}/complete")
        assert resp.status_code == 200
        assert resp.get_json()["is_completed"] is True

    def test_complete_not_found(self, client):
        resp = client.patch("/api/action-items/99999/complete")
        assert resp.status_code == 404


class TestListActionItems:
    def test_list_by_postmortem(self, client, postmortem):
        client.post("/api/action-items/", json={
            "postmortem_id": postmortem["id"],
            "description": "Action item one here",
            "owner": "team-a",
            "due_date": FUTURE_DATE,
        })
        client.post("/api/action-items/", json={
            "postmortem_id": postmortem["id"],
            "description": "Action item two here",
            "owner": "team-b",
            "due_date": FUTURE_DATE,
        })
        resp = client.get(f"/api/action-items/?postmortem_id={postmortem['id']}")
        assert resp.status_code == 200
        assert len(resp.get_json()) == 2

    def test_missing_postmortem_id_param(self, client):
        resp = client.get("/api/action-items/")
        assert resp.status_code == 400