import os

from apscheduler.schedulers.background import BackgroundScheduler

from services.reminder_service import process_due_reminders

scheduler = BackgroundScheduler(timezone="UTC")


def start_scheduler(app):
    if scheduler.running:
        return scheduler

    interval_seconds = int(os.getenv("SCHEDULER_INTERVAL_SECONDS", "15"))
    scheduler.add_job(
        lambda: process_due_reminders(logger=app.logger),
        trigger="interval",
        seconds=interval_seconds,
        id="due-reminder-scanner",
        replace_existing=True,
        max_instances=1,
        coalesce=True,
    )
    scheduler.start()
    app.logger.info("Reminder scheduler started.")
    return scheduler


def shutdown_scheduler():
    if scheduler.running:
        scheduler.shutdown(wait=False)
