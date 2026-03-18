REQUIRED_FIELDS = [
    "incident_id",
    "what_happened",
    "root_cause",
    "impact",
    "resolution_steps",
    "lessons_learned",
]

UPDATABLE_FIELDS = [
    "what_happened",
    "root_cause",
    "impact",
    "resolution_steps",
    "lessons_learned",
]


def validate_create_postmortem(data: dict) -> list[str]:
    errors = []
    for field in REQUIRED_FIELDS:
        if not data.get(field):
            errors.append(f"{field} is required")
    if "incident_id" in data:
        try:
            int(data["incident_id"])
        except (TypeError, ValueError):
            errors.append("incident_id must be an integer")
    return errors


def validate_update_postmortem(data: dict) -> list[str]:
    errors = []
    if not data:
        errors.append("At least one field is required to update")
    unknown = [k for k in data if k not in UPDATABLE_FIELDS]
    if unknown:
        errors.append(f"Unknown fields: {unknown}. Allowed: {UPDATABLE_FIELDS}")
    return errors