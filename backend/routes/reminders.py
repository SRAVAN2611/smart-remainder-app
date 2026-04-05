from flask import Blueprint, current_app, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from models.reminder import validate_reminder_payload
from services.reminder_service import (
    build_reminder_query,
    create_reminder_for_user,
    delete_reminder_for_user,
    get_ordered_reminders_for_user,
    reorder_reminders_for_user,
    update_reminder_for_user,
)
from utils.api import error_response, success_response
from utils.serializers import serialize_reminder

reminders_bp = Blueprint("reminders", __name__, url_prefix="/reminders")


@reminders_bp.get("")
@jwt_required()
def get_reminders():
    user_id = get_jwt_identity()
    search = (request.args.get("search") or "").strip()
    priority = (request.args.get("priority") or "").strip().lower()
    status = (request.args.get("status") or "").strip().lower()

    reminders = get_ordered_reminders_for_user(
        user_id,
        query=build_reminder_query(user_id, search=search, priority=priority, status=status),
    )
    return success_response(
        "Reminders loaded successfully.",
        data={"reminders": [serialize_reminder(reminder) for reminder in reminders]},
    )


@reminders_bp.post("")
@jwt_required()
def create_reminder():
    user_id = get_jwt_identity()
    payload = request.get_json(silent=True) or {}
    if not isinstance(payload, dict):
        return error_response("Request body must be a JSON object.", status_code=400)

    cleaned_data, errors = validate_reminder_payload(payload)

    if errors:
        return error_response("Invalid reminder data.", errors=errors, status_code=400)

    reminder = create_reminder_for_user(user_id, cleaned_data)
    return success_response(
        "Reminder created successfully.",
        data={"reminder": serialize_reminder(reminder)},
        status_code=201,
    )


@reminders_bp.put("/<reminder_id>")
@jwt_required()
def update_reminder(reminder_id):
    user_id = get_jwt_identity()
    payload = request.get_json(silent=True) or {}
    if not isinstance(payload, dict):
        return error_response("Request body must be a JSON object.", status_code=400)

    cleaned_data, errors = validate_reminder_payload(payload, partial=True)

    if errors:
        return error_response("Invalid reminder data.", errors=errors, status_code=400)

    if not cleaned_data:
        return error_response("No reminder fields were provided.", status_code=400)

    updated_reminder = update_reminder_for_user(
        reminder_id,
        user_id,
        cleaned_data,
        logger=current_app.logger,
    )
    if not updated_reminder:
        return error_response("Reminder not found.", status_code=404)

    return success_response(
        "Reminder updated successfully.",
        data={"reminder": serialize_reminder(updated_reminder)},
    )


@reminders_bp.delete("/<reminder_id>")
@jwt_required()
def delete_reminder(reminder_id):
    user_id = get_jwt_identity()
    reminder = delete_reminder_for_user(reminder_id, user_id)
    if not reminder:
        return error_response("Reminder not found.", status_code=404)

    return success_response("Reminder deleted successfully.")


@reminders_bp.patch("/reorder")
@jwt_required()
def reorder_reminders():
    user_id = get_jwt_identity()
    payload = request.get_json(silent=True) or {}
    if not isinstance(payload, dict):
        return error_response("Request body must be a JSON object.", status_code=400)

    ordered_ids = payload.get("reminder_ids") or []

    if not isinstance(ordered_ids, list) or not ordered_ids:
        return error_response(
            "Reminder order payload must include a non-empty reminder_ids array.",
            status_code=400,
        )

    try:
        reminders = reorder_reminders_for_user(user_id, ordered_ids)
    except ValueError as error:
        return error_response(str(error), status_code=400)

    return success_response(
        "Reminder order updated successfully.",
        data={"reminders": [serialize_reminder(reminder) for reminder in reminders]},
    )
