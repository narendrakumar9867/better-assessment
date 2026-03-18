from flask import Blueprint, request, jsonify
from app.services import postmortem_service

postmortems_bp = Blueprint("postmortems", __name__)


@postmortems_bp.get("/<int:incident_id>")
def get_postmortem(incident_id: int):
    result = postmortem_service.get_postmortem_by_incident(incident_id)
    return jsonify(result), 200


@postmortems_bp.post("/")
def create_postmortem():
    data = request.get_json()
    if not data:
        return jsonify({"detail": "Request body is required"}), 400

    required = ["incident_id", "what_happened", "root_cause", "impact", "resolution_steps", "lessons_learned"]
    missing = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({"detail": f"Missing required fields: {missing}"}), 422

    result = postmortem_service.create_postmortem(data)
    return jsonify(result), 201


@postmortems_bp.put("/<int:postmortem_id>")
def update_postmortem(postmortem_id: int):
    data = request.get_json()
    if not data:
        return jsonify({"detail": "Request body is required"}), 400

    result = postmortem_service.update_postmortem(postmortem_id, data)
    return jsonify(result), 200