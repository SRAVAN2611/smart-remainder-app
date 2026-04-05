from datetime import datetime, timezone

ALLOWED_PRIORITIES = {"low", "medium", "high"}
ALLOWED_STATUSES = {"pending", "triggered", "completed"}


def _parse_datetime(value):
    if isinstance(value, datetime):
        parsed_value = value
    else:
        normalized_value = str(value).strip().replace("Z", "+00:00")
        parsed_value = datetime.fromisoformat(normalized_value)

    if parsed_value.tzinfo is None:
        return parsed_value

    return parsed_value.astimezone(timezone.utc).replace(tzinfo=None)


def validate_reminder_payload(payload, partial=False):
    errors = {}
    cleaned = {}

    if not partial or "title" in payload:
        title = (payload.get("title") or "").strip()
        if len(title) < 2:
            errors["title"] = "Title must be at least 2 characters long."
        elif len(title) > 120:
            errors["title"] = "Title must be shorter than 120 characters."
        else:
            cleaned["title"] = title

    if not partial or "description" in payload:
        description = (payload.get("description") or "").strip()
        if len(description) > 280:
            errors["description"] = "Description must be under 280 characters."
        else:
            cleaned["description"] = description

    if not partial or "datetime" in payload or "scheduled_for" in payload:
        raw_datetime = payload.get("datetime") or payload.get("scheduled_for")
        if not raw_datetime:
            errors["datetime"] = "Reminder date and time are required."
        else:
            try:
                cleaned["scheduled_for"] = _parse_datetime(raw_datetime)
            except (TypeError, ValueError):
                errors["datetime"] = "Reminder date and time must be a valid ISO date."

    if not partial or "priority" in payload:
        priority = (payload.get("priority") or "medium").strip().lower()
        if priority not in ALLOWED_PRIORITIES:
            errors["priority"] = "Priority must be low, medium, or high."
        else:
            cleaned["priority"] = priority

    if "status" in payload:
        status = (payload.get("status") or "").strip().lower()
        if status not in ALLOWED_STATUSES:
            errors["status"] = "Status must be pending, triggered, or completed."
        else:
            cleaned["status"] = status

    return cleaned, errors
