from datetime import date
from app.db.session import db
from app.models.action_item import ActionItem
from app.models.postmortem import PostMortem
from app.core.exceptions import raise_404


def get_action_items(postmortem_id: int):
    pm = PostMortem.query.get(postmortem_id)
    if not pm:
        raise_404(f"Post-mortem {postmortem_id} not found")
    items = ActionItem.query.filter_by(postmortem_id=postmortem_id).all()
    return [i.to_dict() for i in items]


def create_action_item(data: dict):
    pm = PostMortem.query.get(data["postmortem_id"])
    if not pm:
        raise_404(f"Post-mortem {data['postmortem_id']} not found")

    due_date = date.fromisoformat(data["due_date"])

    item = ActionItem(
        postmortem_id=data["postmortem_id"],
        description=data["description"],
        owner=data["owner"],
        due_date=due_date,
    )
    db.session.add(item)
    db.session.commit()
    db.session.refresh(item)
    return item.to_dict()


def complete_action_item(item_id: int):
    item = ActionItem.query.get(item_id)
    if not item:
        raise_404(f"Action item {item_id} not found")
    item.is_completed = True
    db.session.commit()
    db.session.refresh(item)
    return item.to_dict()


def delete_action_item(item_id: int):
    item = ActionItem.query.get(item_id)
    if not item:
        raise_404(f"Action item {item_id} not found")
    db.session.delete(item)
    db.session.commit()
    return {"message": f"Action item {item_id} deleted"}