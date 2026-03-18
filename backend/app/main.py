from flask import Flask
from flask_cors import CORS
from app.db.session import db
from app.core.config import settings

from app.api.incidents import incidents_bp
from app.api.postmortems import postmortems_bp
from app.api.action_items import action_items_bp


def create_app():
    app = Flask(__name__)

    app.config["SQLALCHEMY_DATABASE_URI"] = settings.DATABASE_URL
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    CORS(app, origins=settings.ALLOWED_ORIGINS)

    db.init_app(app)

    # Register blueprints
    app.register_blueprint(incidents_bp, url_prefix="/api/incidents")
    app.register_blueprint(postmortems_bp, url_prefix="/api/postmortems")
    app.register_blueprint(action_items_bp, url_prefix="/api/action-items")

    @app.get("/health")
    def health():
        return {"status": "ok"}

    @app.errorhandler(404)
    def not_found(e):
        return {"detail": str(e)}, 404

    @app.errorhandler(400)
    def bad_request(e):
        return {"detail": str(e)}, 400

    @app.errorhandler(422)
    def unprocessable(e):
        return {"detail": str(e)}, 422

    @app.errorhandler(409)
    def conflict(e):
        return {"detail": str(e)}, 409

    @app.errorhandler(500)
    def server_error(e):
        return {"detail": "Internal server error"}, 500

    return app