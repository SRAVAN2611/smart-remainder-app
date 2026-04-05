import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

import { createReminderSocket } from "../services/socket";

export function useRealtimeReminderNotifications({ token, onTriggeredReminder }) {
  const [connected, setConnected] = useState(false);
  const seenTriggeredIdsRef = useRef(new Set());
  const triggeredCallbackRef = useRef(onTriggeredReminder);

  useEffect(() => {
    triggeredCallbackRef.current = onTriggeredReminder;
  }, [onTriggeredReminder]);

  useEffect(() => {
    if (!token) {
      setConnected(false);
      return undefined;
    }

    seenTriggeredIdsRef.current = new Set();
    const socket = createReminderSocket(token);

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));
    socket.on("reminder:triggered", (payload) => {
      const reminder = payload?.data?.reminder;
      if (!reminder || seenTriggeredIdsRef.current.has(reminder.id)) {
        return;
      }

      seenTriggeredIdsRef.current.add(reminder.id);
      toast.success(`Reminder due now: ${reminder.title}`);
      if (triggeredCallbackRef.current) {
        triggeredCallbackRef.current(reminder);
      }
    });

    return () => {
      socket.disconnect();
      setConnected(false);
    };
  }, [token]);

  return { connected };
}

export default useRealtimeReminderNotifications;
