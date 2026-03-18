from app.db.session import db
from app.models.postmortem import PostMortem
from app.models.incident import Incident
from app.core.exceptions import raise_404, raise_409, raise_422


def get_postmortem_by_incident(incident_id: int):
    incident = Incident.query.get(incident_id)
    if not incident:
        raise_404(f"Incident {incident_id} not found")

    pm = PostMortem.query.filter_by(incident_id=incident_id).first()
    if not pm:
        raise_404(f"Post-mortem not found for incident {incident_id}")
    return pm.to_dict()


def create_postmortem(data: dict):
    incident_id = data["incident_id"]
    incident = Incident.query.get(incident_id)
    if not incident:
        raise_404(f"Incident {incident_id} not found")

    if incident.status == "OPEN":
        raise_422("Cannot write post-mortem for an OPEN incident. Move it to INVESTIGATING first.")

    existing = PostMortem.query.filter_by(incident_id=incident_id).first()
    if existing:
        raise_409(f"Post-mortem already exists for incident {incident_id}")

    pm = PostMortem(
        incident_id=incident_id,
        what_happened=data["what_happened"],
        root_cause=data["root_cause"],
        impact=data["impact"],
        resolution_steps=data["resolution_steps"],
        lessons_learned=data["lessons_learned"],
    )
    db.session.add(pm)
    db.session.commit()
    db.session.refresh(pm)
    return pm.to_dict()


def update_postmortem(postmortem_id: int, data: dict):
    pm = PostMortem.query.get(postmortem_id)
    if not pm:
        raise_404(f"Post-mortem {postmortem_id} not found")

    fields = ["what_happened", "root_cause", "impact", "resolution_steps", "lessons_learned"]
    for field in fields:
        if field in data:
            setattr(pm, field, data[field])

    db.session.commit()
    db.session.refresh(pm)
    return pm.to_dict()