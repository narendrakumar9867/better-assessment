from datetime import datetime, timezone
from app.db.session import db


class PostMortem(db.Model):
    __tablename__ = "post_mortems"

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    incident_id = db.Column(db.Integer, db.ForeignKey("incidents.id"), nullable=False, unique=True)
    what_happened = db.Column(db.Text, nullable=False)
    root_cause = db.Column(db.Text, nullable=False)
    impact = db.Column(db.Text, nullable=False)
    resolution_steps = db.Column(db.Text, nullable=False)
    lessons_learned = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))

    action_items = db.relationship("ActionItem", backref="postmortem", lazy=True)

    def to_dict(self):
        return {
            "id": self.id,
            "incident_id": self.incident_id,
            "what_happened": self.what_happened,
            "root_cause": self.root_cause,
            "impact": self.impact,
            "resolution_steps": self.resolution_steps,
            "lessons_learned": self.lessons_learned,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "action_items": [a.to_dict() for a in self.action_items],
        }