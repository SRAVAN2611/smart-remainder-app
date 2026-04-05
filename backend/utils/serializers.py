from datetime import datetime, timezone


def _serialize_datetime(value):
    if not value:
        return None
    if value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc).isoformat()
    return value.astimezone(timezone.utc).isoformat()


def serialize_user(user):
    return {
        "id": str(user["_id"]),
        "name": user.get("name", ""),
        "email": user.get("email", ""),
        "role": user.get("role", "user"),
        "created_at": _serialize_datetime(user.get("created_at")),
    }


def serialize_reminder(reminder):
    return {
        "id": str(reminder["_id"]),
        "title": reminder.get("title", ""),
        "description": reminder.get("description", ""),
        "priority": reminder.get("priority", "medium"),
        "status": reminder.get("status", "pending"),
        "position": reminder.get("position", 0),
        "scheduled_for": _serialize_datetime(reminder.get("scheduled_for")),
        "created_at": _serialize_datetime(reminder.get("created_at")),
        "updated_at": _serialize_datetime(reminder.get("updated_at")),
        "triggered_at": _serialize_datetime(reminder.get("triggered_at")),
        "email_sent_at": _serialize_datetime(reminder.get("email_sent_at")),
    }
