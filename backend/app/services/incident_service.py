from datetime import datetime, timezone
from app.db.session import db
from app.models.incident import Incident
from app.core.exceptions import raise_404, raise_400, raise_422

VALID_TRANSITIONS = {
    "OPEN": ["INVESTIGATING"],
    "INVESTIGATING": ["RESOLVED"],
    "RESOLVED": [],
}


def get_all_incidents(status: str = None, severity: str = None):
    query = Incident.query
    if status:
        query = query.filter(Incident.status == status.upper())
    if severity:
        query = query.filter(Incident.severity == severity.upper())
    return [i.to_dict() for i in query.order_by(Incident.created_at.desc()).all()]


def get_incident_by_id(incident_id: int):
    incident = Incident.query.get(incident_id)
    if not incident:
        raise_404(f"Incident {incident_id} not found")
    return incident


def create_incident(data: dict):
    incident = Incident(
        title=data["title"],
        description=data["description"],
        severity=data["severity"],
        affected_service=data["affected_service"],
        status="OPEN",
    )
    db.session.add(incident)
    db.session.commit()
    db.session.refresh(incident)
    return incident.to_dict()


def transition_status(incident_id: int, new_status: str):
    incident = get_incident_by_id(incident_id)

    allowed = VALID_TRANSITIONS.get(incident.status, [])
    if new_status not in allowed:
        raise_400(
            f"Cannot transition from {incident.status} to {new_status}. "
            f"Allowed: {allowed if allowed else 'none (incident is resolved)'}"
        )

    if new_status == "RESOLVED":
        if incident.postmortem is None:
            raise_422("Cannot resolve incident without a post-mortem")
        incident.resolved_at = datetime.now(timezone.utc)

    incident.status = new_status
    db.session.commit()
    db.session.refresh(incident)
    return incident.to_dict()


def delete_incident(incident_id: int):
    incident = get_incident_by_id(incident_id)
    if incident.status != "OPEN":
        raise_400("Only OPEN incidents can be deleted")
    db.session.delete(incident)
    db.session.commit()
    return {"message": f"Incident {incident_id} deleted"}