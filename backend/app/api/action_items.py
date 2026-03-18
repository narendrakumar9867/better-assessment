from flask import Blueprint, request, jsonify
from app.services import action_item_service

action_items_bp = Blueprint("action_items", __name__)


@action_items_bp.get("/")
def list_action_items():
    postmortem_id = request.args.get("postmortem_id", type=int)
    if not postmortem_id:
        return jsonify({"detail": "postmortem_id query param is required"}), 400

    result = action_item_service.get_action_items(postmortem_id)
    return jsonify(result), 200


@action_items_bp.post("/")
def create_action_item():
    data = request.get_json()
    if not data:
        return jsonify({"detail": "Request body is required"}), 400

    required = ["postmortem_id", "description", "owner", "due_date"]
    missing = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({"detail": f"Missing required fields: {missing}"}), 422

    result = action_item_service.create_action_item(data)
    return jsonify(result), 201


@action_items_bp.patch("/<int:item_id>/complete")
def complete_action_item(item_id: int):
    result = action_item_service.complete_action_item(item_id)
    return jsonify(result), 200


@action_items_bp.delete("/<int:item_id>")
def delete_action_item(item_id: int):
    result = action_item_service.delete_action_item(item_id)
    return jsonify(result), 200