import atexit
import os
import re
from datetime import timedelta

from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS

import socket_events
from extensions import jwt, socketio
from routes.admin import admin_bp
from routes.auth import auth_bp
from routes.reminders import reminders_bp
from scheduler.reminder_scheduler import shutdown_scheduler, start_scheduler
from utils.api import error_response, register_error_handlers, success_response
from utils.db import init_db

load_dotenv()


def build_cors_origins():
    configured_origins = []

    for env_key in ("CLIENT_ORIGINS", "CLIENT_ORIGIN"):
        raw_value = os.getenv(env_key, "")
        if not raw_value:
            continue

        configured_origins.extend(
            origin.strip() for origin in raw_value.split(",") if origin.strip()
        )

    if not configured_origins:
        configured_origins.append("http://localhost:5173")

    # Support common local dev entry points so auth still works from localhost,
    # 127.0.0.1, LAN previews, or IDE-hosted browser previews.
    local_dev_patterns = [
        re.compile(r"^https?://localhost(?::\d+)?$"),
        re.compile(r"^https?://127\.0\.0\.1(?::\d+)?$"),
        re.compile(r"^https?://\[::1\](?::\d+)?$"),
        re.compile(r"^https?://10\.\d{1,3}\.\d{1,3}\.\d{1,3}(?::\d+)?$"),
        re.compile(r"^https?://192\.168\.\d{1,3}\.\d{1,3}(?::\d+)?$"),
        re.compile(r"^https?://172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}(?::\d+)?$"),
    ]

    return [*configured_origins, *local_dev_patterns]


def create_app():
    app = Flask(__name__)
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "development-secret-key")
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(
        hours=int(os.getenv("JWT_EXPIRES_HOURS", "24"))
    )
    app.config["JSON_SORT_KEYS"] = False
    app.config["DEBUG"] = os.getenv("FLASK_DEBUG", "true").lower() == "true"

    cors_origins = build_cors_origins()

    CORS(
        app,
        resources={r"/*": {"origins": cors_origins}},
        supports_credentials=False,
    )
    jwt.init_app(app)
    socketio.init_app(app, cors_allowed_origins=cors_origins)

    init_db()
    register_error_handlers(app)
    app.register_blueprint(admin_bp)
    app.register_blueprint(auth_bp)
    app.register_blueprint(reminders_bp)

    @app.get("/")
    def health_check():
        return success_response(
            "Smart Reminder API is running.",
            data={"status": "ok"},
        )

    @jwt.unauthorized_loader
    def handle_missing_token(_error):
        return error_response("Authentication token is missing.", status_code=401)

    @jwt.invalid_token_loader
    def handle_invalid_token(_error):
        return error_response("Authentication token is invalid.", status_code=401)

    @jwt.expired_token_loader
    def handle_expired_token(_jwt_header, _jwt_payload):
        return error_response("Your session has expired. Please sign in again.", status_code=401)

    should_start_scheduler = os.getenv("RUN_SCHEDULER", "true").lower() == "true"
    reloader_safe = not app.debug or os.getenv("WERKZEUG_RUN_MAIN") == "true"
    if should_start_scheduler and reloader_safe:
        start_scheduler(app)
        atexit.register(shutdown_scheduler)

    return app


app = create_app()


if __name__ == "__main__":
    socketio.run(
        app,
        host="0.0.0.0",
        port=int(os.getenv("PORT", "5000")),
        debug=app.config["DEBUG"],
        use_reloader=app.config["DEBUG"],
        allow_unsafe_werkzeug=True,
    )
