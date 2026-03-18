from datetime import date


def validate_create_action_item(data: dict) -> list[str]:
    errors = []
    if not data.get("postmortem_id"):
        errors.append("postmortem_id is required")
    else:
        try:
            int(data["postmortem_id"])
        except (TypeError, ValueError):
            errors.append("postmortem_id must be an integer")

    if not data.get("description") or len(data["description"].strip()) < 1:
        errors.append("description is required")

    if not data.get("owner") or len(data["owner"].strip()) < 1:
        errors.append("owner is required")

    if not data.get("due_date"):
        errors.append("due_date is required (format: YYYY-MM-DD)")
    else:
        try:
            parsed = date.fromisoformat(data["due_date"])
            if parsed < date.today():
                errors.append("due_date cannot be in the past")
        except ValueError:
            errors.append("due_date must be in format: YYYY-MM-DD")

    return errors