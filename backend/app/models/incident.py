from datetime import datetime, timezone
from app.db.session import db


class Incident(db.Model):
    __tablename__ = "incidents"

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=False)
    severity = db.Column(db.Enum("P0", "P1", "P2", "P3", name="severity_enum"), nullable=False)
    status = db.Column(
        db.Enum("OPEN", "INVESTIGATING", "RESOLVED", name="status_enum"),
        nullable=False,
        default="OPEN",
    )
    affected_service = db.Column(db.String(100), nullable=False)
    created_at = db.Column(db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))
    resolved_at = db.Column(db.DateTime, nullable=True)

    postmortem = db.relationship("PostMortem", backref="incident", uselist=False)

    def to_dict(self):
        resolution_time = None
        if self.resolved_at and self.created_at:
            delta = self.resolved_at - self.created_at
            resolution_time = int(delta.total_seconds() / 60)

        return {
            "id": self.id,
            "title": self.title,
            "description": self.description,
            "severity": self.severity,
            "status": self.status,
            "affected_service": self.affected_service,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "resolved_at": self.resolved_at.isoformat() if self.resolved_at else None,
            "resolution_time_minutes": resolution_time,
            "has_postmortem": self.postmortem is not None,
        }