import { useEffect, useState } from "react";

import reminderService from "../services/reminderService";

function mergeReminder(currentReminders, incomingReminder) {
  const existingIndex = currentReminders.findIndex((reminder) => reminder.id === incomingReminder.id);
  if (existingIndex === -1) {
    return [...currentReminders, incomingReminder].sort(
      (left, right) => (left.position ?? 0) - (right.position ?? 0)
    );
  }

  const nextReminders = [...currentReminders];
  nextReminders[existingIndex] = incomingReminder;
  return nextReminders.sort((left, right) => (left.position ?? 0) - (right.position ?? 0));
}

export function useReminders({ token, onUnauthorized }) {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);

  const runRequest = async (request) => {
    try {
      return await request();
    } catch (error) {
      if (error.response?.status === 401 && onUnauthorized) {
        onUnauthorized();
      }
      throw error;
    }
  };

  const refreshReminders = async ({ silent = false, params } = {}) => {
    if (!silent) {
      setLoading(true);
    }

    try {
      const data = await runRequest(() => reminderService.getAll(params));
      setReminders(data.reminders || []);
      return data.reminders || [];
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (!token) {
      setReminders([]);
      setLoading(false);
      return;
    }

    refreshReminders().catch(() => {});
  }, [token]);

  const createReminder = async (payload) => {
    const data = await runRequest(() => reminderService.create(payload));
    setReminders((currentReminders) => mergeReminder(currentReminders, data.reminder));
    return data.reminder;
  };

  const updateReminder = async (id, payload) => {
    const data = await runRequest(() => reminderService.update(id, payload));
    setReminders((currentReminders) => mergeReminder(currentReminders, data.reminder));
    return data.reminder;
  };

  const deleteReminder = async (id) => {
    await runRequest(() => reminderService.remove(id));
    setReminders((currentReminders) => currentReminders.filter((reminder) => reminder.id !== id));
  };

  const reorderReminders = async (reminderIds) => {
    const data = await runRequest(() => reminderService.reorder(reminderIds));
    setReminders(data.reminders || []);
    return data.reminders || [];
  };

  const upsertReminder = (reminder) => {
    setReminders((currentReminders) => mergeReminder(currentReminders, reminder));
  };

  return {
    reminders,
    loading,
    refreshReminders,
    createReminder,
    updateReminder,
    deleteReminder,
    reorderReminders,
    upsertReminder,
    setReminders,
  };
}

export default useReminders;
