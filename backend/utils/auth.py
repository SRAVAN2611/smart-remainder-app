from functools import wraps

from bson import ObjectId
from bson.errors import InvalidId
from flask import g
from flask_jwt_extended import get_jwt_identity, verify_jwt_in_request

from models.user import normalize_role
from utils.api import error_response
from utils.db import get_users_collection


def get_current_user_document():
    identity = get_jwt_identity()
    if not identity:
        return None

    try:
        user_id = ObjectId(identity)
    except InvalidId:
        return None

    user = get_users_collection().find_one({"_id": user_id})
    if user and user.get("role") not in {"user", "admin"}:
        normalized_role = normalize_role(user.get("role"))
        get_users_collection().update_one({"_id": user_id}, {"$set": {"role": normalized_role}})
        user["role"] = normalized_role
    elif user and "role" not in user:
        get_users_collection().update_one({"_id": user_id}, {"$set": {"role": "user"}})
        user["role"] = "user"

    return user


def roles_required(*roles):
    allowed_roles = {role.lower() for role in roles}

    def decorator(view):
        @wraps(view)
        def wrapped(*args, **kwargs):
            verify_jwt_in_request()
            user = get_current_user_document()

            if not user:
                return error_response("Authentication is required.", status_code=401)

            user_role = normalize_role(user.get("role"))
            if user_role not in allowed_roles:
                return error_response("You do not have permission to access this resource.", status_code=403)

            g.current_user = user
            return view(*args, **kwargs)

        return wrapped

    return decorator
