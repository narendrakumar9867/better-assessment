# Incident Logger — Backend

Python + Flask REST API for the Incident Logger & Post-Mortem Tracker.

---

## Key Technical Decisions

**Flask over FastAPI**
Flask was chosen for simplicity and predictability. No async complexity, straightforward request/response cycle, easy to reason about for a small internal tool.

**Service Layer Separation**
Routes (`api/`) are thin — they only parse requests and return responses. All business logic lives in `services/`. This means you can test business rules without HTTP, and adding a new route never risks breaking existing logic.

**State Machine for Incident Status**
Status transitions are enforced in `incident_service.py` via an explicit dictionary:
```python
VALID_TRANSITIONS = {
    "OPEN": ["INVESTIGATING"],
    "INVESTIGATING": ["RESOLVED"],
    "RESOLVED": [],
}
```
Invalid transitions return `400`. Resolving without a post-mortem returns `422`. This prevents the system from ever entering an invalid state — by code, not by convention.

**Post-Mortem as a Hard Requirement**
An incident cannot move to `RESOLVED` unless a post-mortem exists. This is enforced at both the service layer (422 error) and the DB layer (UNIQUE constraint on `incident_id`). Both guards must fail independently for the rule to hold.

**SQLAlchemy ORM + Alembic**
Models are defined in `models/` and migrations in `migrations/`. Schema changes are versioned — no manual `ALTER TABLE` commands. `db.create_all()` is only used in tests.

**Input Validation in Two Places**
Schemas in `schemas/` validate shape and types. Services validate business rules (e.g. "can't post-mortem an OPEN incident"). These are intentionally separate — schema errors return 422, business rule errors return 400 or 409.

**SQLite for Tests**
Tests use an in-memory SQLite DB via `conftest.py`. No PostgreSQL needed to run the test suite. This keeps CI fast and removes infrastructure dependency from correctness checks.

**Consistent Error Shape**
All errors return `{"detail": "..."}`. Frontend always knows where to find the error message.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Flask 3 |
| ORM | SQLAlchemy + Flask-SQLAlchemy |
| Migrations | Alembic |
| Database | PostgreSQL (SQLite for tests) |
| Testing | Pytest + pytest-flask |

---

## Run

```bash
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
python run.py
```

## Test

```bash
pytest tests/ -v
```