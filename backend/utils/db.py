import os

from pymongo import ASCENDING, MongoClient

_client = None
_database = None


def init_db():
    global _client, _database

    if _database is not None:
        return _database

    mongo_uri = os.getenv("MONGO_URI", "mongodb://127.0.0.1:27017/")
    database_name = os.getenv("MONGO_DB_NAME", "smart_reminder")
    _client = MongoClient(mongo_uri)
    _database = _client[database_name]

    _database.users.create_index([("email", ASCENDING)], unique=True)
    _database.users.create_index([("role", ASCENDING), ("created_at", ASCENDING)])
    _database.reminders.create_index([("user_id", ASCENDING), ("position", ASCENDING)])
    _database.reminders.create_index([("user_id", ASCENDING), ("scheduled_for", ASCENDING)])
    _database.reminders.create_index([("user_id", ASCENDING), ("status", ASCENDING), ("scheduled_for", ASCENDING)])
    _database.reminders.create_index([("status", ASCENDING), ("scheduled_for", ASCENDING)])
    _database.reminders.create_index([("priority", ASCENDING), ("scheduled_for", ASCENDING)])
    return _database


def get_db():
    return init_db()


def get_users_collection():
    return get_db()["users"]


def get_reminders_collection():
    return get_db()["reminders"]
