import re
from datetime import datetime

from bson import ObjectId
from bson.errors import InvalidId
from pymongo import ReturnDocument, UpdateOne

from services.notification_service import notify_triggered_reminders
from utils.db import get_reminders_collection, get_users_collection
from utils.serializers import serialize_reminder


def _parse_object_id(value):
    try:
        return ObjectId(value)
    except (InvalidId, TypeError):
        return None


def _ensure_user_positions(user_id):
    reminders_collection = get_reminders_collection()
    reminders = list(
        reminders_collection.find(
            {"user_id": user_id},
            projection={"_id": 1, "position": 1},
        ).sort([("position", 1), ("scheduled_for", 1), ("created_at", 1)])
    )

    if not reminders or all("position" in reminder for reminder in reminders):
        return

    bulk_updates = []
    for index, reminder in enumerate(reminders):
        bulk_updates.append(
            UpdateOne({"_id": reminder["_id"]}, {"$set": {"position": index + 1}})
        )

    if bulk_updates:
        reminders_collection.bulk_write(bulk_updates, ordered=False)


def build_reminder_query(user_id, search="", priority="", status=""):
    query = {"user_id": user_id}
    normalized_search = (search or "").strip()
    normalized_priority = (priority or "").strip().lower()
    normalized_status = (status or "").strip().lower()

    if normalized_search:
        escaped_search = re.escape(normalized_search)
        query["$or"] = [
            {"title": {"$regex": escaped_search, "$options": "i"}},
            {"description": {"$regex": escaped_search, "$options": "i"}},
        ]

    if normalized_priority and normalized_priority != "all":
        query["priority"] = normalized_priority

    if normalized_status and normalized_status != "all":
        query["status"] = normalized_status

    return query


def get_ordered_reminders_for_user(user_id, query=None):
    _ensure_user_positions(user_id)
    reminders_cursor = get_reminders_collection().find(query or {"user_id": user_id}).sort(
        [("position", 1), ("scheduled_for", 1)]
    )
    return list(reminders_cursor)


def _get_next_position(user_id):
    last_reminder = get_reminders_collection().find_one(
        {"user_id": user_id},
        projection={"position": 1},
        sort=[("position", -1)],
    )
    return (last_reminder or {}).get("position", 0) + 1


def create_reminder_for_user(user_id, cleaned_data):
    now = datetime.utcnow()
    status = cleaned_data.get("status", "pending")
    reminder_document = {
        "user_id": user_id,
        **cleaned_data,
        "status": status,
        "position": _get_next_position(user_id),
        "created_at": now,
        "updated_at": now,
        "triggered_at": now if status == "triggered" else None,
        "email_sent_at": None,
    }

    insert_result = get_reminders_collection().insert_one(reminder_document)
    reminder_document["_id"] = insert_result.inserted_id
    return reminder_document


def find_user_reminder(reminder_id, user_id):
    object_id = _parse_object_id(reminder_id)
    if not object_id:
        return None

    return get_reminders_collection().find_one({"_id": object_id, "user_id": user_id})


def _hydrate_users_for_reminders(reminders):
    user_ids = {_parse_object_id(reminder.get("user_id")) for reminder in reminders}
    user_ids = [user_id for user_id in user_ids if user_id]
    if not user_ids:
        return {}

    users = get_users_collection().find(
        {"_id": {"$in": user_ids}},
        projection={"name": 1, "email": 1, "role": 1},
    )
    return {str(user["_id"]): user for user in users}


def _handle_trigger_transition(reminder_before, reminder_after, logger=None):
    became_triggered = (
        reminder_before.get("status") != "triggered"
        and reminder_after.get("status") == "triggered"
    )

    if became_triggered:
        notify_triggered_reminders(
            [reminder_after],
            users_by_id=_hydrate_users_for_reminders([reminder_after]),
            logger=logger,
        )


def update_reminder_for_user(reminder_id, user_id, cleaned_data, logger=None):
    existing_reminder = find_user_reminder(reminder_id, user_id)
    if not existing_reminder:
        return None

    updates = {**cleaned_data, "updated_at": datetime.utcnow()}

    if "scheduled_for" in updates and updates["scheduled_for"] != existing_reminder["scheduled_for"]:
        updates["status"] = "pending"
        updates["triggered_at"] = None
        updates["email_sent_at"] = None

    if updates.get("status") == "triggered" and existing_reminder.get("status") != "triggered":
        updates["triggered_at"] = datetime.utcnow()
    elif updates.get("status") == "pending":
        updates["triggered_at"] = None
        updates["email_sent_at"] = None
    elif updates.get("status") == "completed":
        updates.setdefault("triggered_at", existing_reminder.get("triggered_at"))

    updated_reminder = get_reminders_collection().find_one_and_update(
        {"_id": existing_reminder["_id"], "user_id": user_id},
        {"$set": updates},
        return_document=ReturnDocument.AFTER,
    )

    _handle_trigger_transition(existing_reminder, updated_reminder, logger=logger)
    return updated_reminder


def delete_reminder_for_user(reminder_id, user_id):
    reminder = find_user_reminder(reminder_id, user_id)
    if not reminder:
        return None

    get_reminders_collection().delete_one({"_id": reminder["_id"], "user_id": user_id})
    return reminder


def reorder_reminders_for_user(user_id, ordered_ids):
    _ensure_user_positions(user_id)
    reminders_collection = get_reminders_collection()
    parsed_ids = [_parse_object_id(reminder_id) for reminder_id in ordered_ids]

    if not parsed_ids or any(reminder_id is None for reminder_id in parsed_ids):
        raise ValueError("Reminder order contains invalid identifiers.")

    owned_count = reminders_collection.count_documents(
        {"_id": {"$in": parsed_ids}, "user_id": user_id}
    )
    total_owned_count = reminders_collection.count_documents({"user_id": user_id})
    if len(set(parsed_ids)) != len(parsed_ids):
        raise ValueError("Reminder order includes duplicate reminders.")
    if owned_count != len(parsed_ids):
        raise ValueError("Reminder order includes reminders that do not belong to you.")
    if total_owned_count != len(parsed_ids):
        raise ValueError("Reminder order must include every reminder in your workspace.")

    bulk_updates = []
    now = datetime.utcnow()
    for index, reminder_id in enumerate(parsed_ids):
        bulk_updates.append(
            UpdateOne(
                {"_id": reminder_id, "user_id": user_id},
                {"$set": {"position": index + 1, "updated_at": now}},
            )
        )

    reminders_collection.bulk_write(bulk_updates, ordered=False)
    return get_ordered_reminders_for_user(user_id)


def process_due_reminders(logger=None):
    reminders_collection = get_reminders_collection()
    now = datetime.utcnow()
    due_reminders = list(
        reminders_collection.find(
            {
                "status": "pending",
                "scheduled_for": {"$lte": now},
            }
        )
    )

    if not due_reminders:
        return 0

    reminder_ids = [reminder["_id"] for reminder in due_reminders]
    reminders_collection.update_many(
        {"_id": {"$in": reminder_ids}},
        {
            "$set": {
                "status": "triggered",
                "triggered_at": now,
                "updated_at": now,
            }
        },
    )

    for reminder in due_reminders:
        reminder["status"] = "triggered"
        reminder["triggered_at"] = now
        reminder["updated_at"] = now

    notify_triggered_reminders(
        due_reminders,
        users_by_id=_hydrate_users_for_reminders(due_reminders),
        logger=logger,
    )
    return len(due_reminders)


def build_admin_summary():
    reminders_collection = get_reminders_collection()
    users_collection = get_users_collection()
    start_of_day = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)

    total_users = users_collection.estimated_document_count()
    total_reminders = reminders_collection.estimated_document_count()
    triggered_today = reminders_collection.count_documents(
        {
            "triggered_at": {"$gte": start_of_day},
        }
    )
    completed_total = reminders_collection.count_documents({"status": "completed"})
    latest_reminders = list(
        reminders_collection.find(
            {},
            projection={
                "title": 1,
                "priority": 1,
                "status": 1,
                "scheduled_for": 1,
                "created_at": 1,
                "updated_at": 1,
                "triggered_at": 1,
                "description": 1,
                "user_id": 1,
                "position": 1,
            },
        ).sort("created_at", -1).limit(5)
    )

    return {
        "metrics": {
            "total_users": total_users,
            "total_reminders": total_reminders,
            "triggered_today": triggered_today,
            "completed_total": completed_total,
        },
        "recent_reminders": [serialize_reminder(reminder) for reminder in latest_reminders],
    }
