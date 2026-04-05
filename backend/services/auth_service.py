from datetime import datetime

from flask_jwt_extended import create_access_token
from pymongo.errors import DuplicateKeyError

from models.user import normalize_role, resolve_registration_role
from utils.db import get_users_collection
from utils.security import check_password, hash_password, normalize_email
from utils.serializers import serialize_user


def _build_token(user):
    return create_access_token(
        identity=str(user["_id"]),
        additional_claims={"role": normalize_role(user.get("role"))},
    )


def _ensure_user_role(user):
    users_collection = get_users_collection()
    normalized_role = normalize_role(user.get("role"))

    if user.get("role") != normalized_role:
        users_collection.update_one({"_id": user["_id"]}, {"$set": {"role": normalized_role}})
        user["role"] = normalized_role

    return user


def build_auth_payload(user):
    normalized_user = _ensure_user_role(user)
    return {
        "user": serialize_user(normalized_user),
        "access_token": _build_token(normalized_user),
    }


def create_user(name, email, password):
    users_collection = get_users_collection()
    normalized_email = normalize_email(email)
    is_first_user = users_collection.estimated_document_count() == 0
    role = resolve_registration_role(normalized_email, is_first_user)

    user_document = {
        "name": name.strip(),
        "email": normalized_email,
        "password_hash": hash_password(password),
        "role": role,
        "created_at": datetime.utcnow(),
    }

    try:
        insert_result = users_collection.insert_one(user_document)
    except DuplicateKeyError as error:
        raise ValueError("An account with that email already exists.") from error

    user_document["_id"] = insert_result.inserted_id
    return user_document


def authenticate_user(email, password):
    users_collection = get_users_collection()
    user = users_collection.find_one({"email": normalize_email(email)})

    if not user or not check_password(password, user["password_hash"]):
        raise ValueError("Invalid email or password.")

    return _ensure_user_role(user)


def get_authenticated_user(user_id):
    user = get_users_collection().find_one({"_id": user_id})
    return _ensure_user_role(user) if user else None
