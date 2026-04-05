from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from services.auth_service import authenticate_user, build_auth_payload, create_user
from utils.api import error_response, success_response
from utils.auth import get_current_user_document
from utils.security import normalize_email

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")


def _validate_auth_payload(payload, require_name=False):
    errors = {}
    email = normalize_email(payload.get("email"))
    password = payload.get("password", "")
    name = (payload.get("name") or "").strip()

    if not email or "@" not in email:
        errors["email"] = "Enter a valid email address."
    if len(password) < 8:
        errors["password"] = "Password must be at least 8 characters long."
    if require_name and len(name) < 2:
        errors["name"] = "Name must be at least 2 characters long."

    return {"name": name, "email": email, "password": password}, errors


@auth_bp.post("/register")
def register():
    payload = request.get_json(silent=True) or {}
    if not isinstance(payload, dict):
        return error_response("Request body must be a JSON object.", status_code=400)

    cleaned, errors = _validate_auth_payload(payload, require_name=True)

    if errors:
        return error_response("Invalid registration data.", errors=errors, status_code=400)

    try:
        user = create_user(cleaned["name"], cleaned["email"], cleaned["password"])
    except ValueError as error:
        return error_response(str(error), status_code=409)

    return success_response(
        "Registration successful.",
        data=build_auth_payload(user),
        status_code=201,
    )


@auth_bp.post("/login")
def login():
    payload = request.get_json(silent=True) or {}
    if not isinstance(payload, dict):
        return error_response("Request body must be a JSON object.", status_code=400)

    cleaned, errors = _validate_auth_payload(payload)

    if "email" in errors or "password" in errors:
        return error_response("Invalid email or password.", status_code=400)

    try:
        user = authenticate_user(cleaned["email"], cleaned["password"])
    except ValueError as error:
        return error_response(str(error), status_code=401)

    return success_response("Login successful.", data=build_auth_payload(user))


@auth_bp.get("/me")
@jwt_required()
def get_current_user():
    user = get_current_user_document()
    if not user:
        return error_response("Unable to load the current user.", status_code=404)

    return success_response(
        "Current user loaded successfully.",
        data={"user": build_auth_payload(user)["user"]},
    )
