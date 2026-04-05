import os

ALLOWED_ROLES = {"user", "admin"}


def get_admin_emails():
    raw_value = os.getenv("ADMIN_EMAILS", "")
    return {email.strip().lower() for email in raw_value.split(",") if email.strip()}


def normalize_role(role):
    normalized_role = (role or "user").strip().lower()
    return normalized_role if normalized_role in ALLOWED_ROLES else "user"


def resolve_registration_role(email, is_first_user):
    if is_first_user or email in get_admin_emails():
        return "admin"
    return "user"
