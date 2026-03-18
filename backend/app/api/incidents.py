from flask import Blueprint, request, jsonify
from app.services import incident_service

incidents_bp = Blueprint("incidents", __name__)


@incidents_bp.get("/")
def list_incidents():
    status = request.args.get("status")
    severity = request.args.get("severity")
    return jsonify(incident_service.get_all_incidents(status, severity)), 200


@incidents_bp.get("/<int:incident_id>")
def get_incident(incident_id: int):
    incident = incident_service.get_incident_by_id(incident_id)
    return jsonify(incident.to_dict()), 200


@incidents_bp.post("/")
def create_incident():
    data = request.get_json()
    if not data:
        return jsonify({"detail": "Request body is required"}), 400

    required = ["title", "description", "severity", "affected_service"]
    missing = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({"detail": f"Missing required fields: {missing}"}), 422

    if data["severity"] not in ("P0", "P1", "P2", "P3"):
        return jsonify({"detail": "severity must be one of: P0, P1, P2, P3"}), 422

    if len(data["title"]) < 5:
        return jsonify({"detail": "title must be at least 5 characters"}), 422

    result = incident_service.create_incident(data)
    return jsonify(result), 201


@incidents_bp.patch("/<int:incident_id>/status")
def update_status(incident_id: int):
    data = request.get_json()
    if not data or "status" not in data:
        return jsonify({"detail": "status field is required"}), 400

    valid_statuses = ("OPEN", "INVESTIGATING", "RESOLVED")
    if data["status"] not in valid_statuses:
        return jsonify({"detail": f"status must be one of: {valid_statuses}"}), 422

    result = incident_service.transition_status(incident_id, data["status"])
    return jsonify(result), 200


@incidents_bp.delete("/<int:incident_id>")
def delete_incident(incident_id: int):
    result = incident_service.delete_incident(incident_id)
    return jsonify(result), 200