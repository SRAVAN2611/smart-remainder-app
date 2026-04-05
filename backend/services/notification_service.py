import os
import smtplib
from datetime import datetime
from email.message import EmailMessage

from extensions import socketio
from utils.db import get_reminders_collection
from utils.serializers import serialize_reminder


def _build_email_message(user, reminder):
    sender_email = os.getenv("EMAIL_USER")
    if not sender_email:
        return None

    recipient_email = user.get("email")
    if not recipient_email:
        return None

    message = EmailMessage()
    message["Subject"] = f"Reminder Triggered: {reminder.get('title', 'Smart Reminder Alert')}"
    message["From"] = sender_email
    message["To"] = recipient_email
    message.set_content(
        "\n".join(
            [
                f"Hi {user.get('name', 'there')},",
                "",
                "Your reminder has just been triggered.",
                f"Title: {reminder.get('title', 'Untitled reminder')}",
                f"Priority: {reminder.get('priority', 'medium').title()}",
                f"Description: {reminder.get('description') or 'No description provided.'}",
                "",
                "Open Smart Reminder to review or complete it.",
            ]
        )
    )
    return message


def send_triggered_email(user, reminder, logger=None):
    email_user = os.getenv("EMAIL_USER")
    email_pass = os.getenv("EMAIL_PASS")
    smtp_host = os.getenv("EMAIL_SMTP_HOST", "smtp.gmail.com")
    smtp_port = int(os.getenv("EMAIL_SMTP_PORT", "587"))

    if not email_user or not email_pass:
        return False

    message = _build_email_message(user, reminder)
    if message is None:
        return False

    try:
        with smtplib.SMTP(smtp_host, smtp_port, timeout=15) as server:
            server.starttls()
            server.login(email_user, email_pass)
            server.send_message(message)
        return True
    except Exception as error:  # pragma: no cover - network/runtime integration
        if logger:
            logger.warning("Unable to send reminder email for %s: %s", reminder.get("_id"), error)
        return False


def emit_triggered_reminder(reminder):
    socketio.emit(
        "reminder:triggered",
        {
            "success": True,
            "message": "A reminder has been triggered.",
            "data": {
                "reminder": serialize_reminder(reminder),
            },
        },
        room=f"user:{reminder.get('user_id')}",
    )


def notify_triggered_reminders(reminders, users_by_id=None, logger=None):
    users_by_id = users_by_id or {}

    for reminder in reminders:
        emit_triggered_reminder(reminder)
        user = users_by_id.get(reminder.get("user_id"))
        if user:
            email_sent = send_triggered_email(user, reminder, logger=logger)
            if email_sent:
                sent_at = datetime.utcnow()
                get_reminders_collection().update_one(
                    {"_id": reminder["_id"]},
                    {"$set": {"email_sent_at": sent_at}},
                )
                reminder["email_sent_at"] = sent_at
