from dataclasses import dataclass
from typing import Optional


VALID_SEVERITIES = ("P0", "P1", "P2", "P3")
VALID_STATUSES = ("OPEN", "INVESTIGATING", "RESOLVED")


def validate_create_incident(data: dict) -> list[str]:
    errors = []
    if not data.get("title") or len(data["title"].strip()) < 5:
        errors.append("title must be at least 5 characters")
    if not data.get("description") or len(data["description"].strip()) < 10:
        errors.append("description must be at least 10 characters")
    if data.get("severity") not in VALID_SEVERITIES:
        errors.append(f"severity must be one of: {VALID_SEVERITIES}")
    if not data.get("affected_service") or len(data["affected_service"].strip()) < 1:
        errors.append("affected_service is required")
    return errors


def validate_update_status(data: dict) -> list[str]:
    errors = []
    if "status" not in data:
        errors.append("status field is required")
    elif data["status"] not in VALID_STATUSES:
        errors.append(f"status must be one of: {VALID_STATUSES}")
    return errors