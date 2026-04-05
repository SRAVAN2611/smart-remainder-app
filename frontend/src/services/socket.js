import { io } from "socket.io-client";

export function createReminderSocket(token) {
  return io(import.meta.env.VITE_SOCKET_URL || import.meta.env.VITE_API_URL || "http://localhost:5000", {
    transports: ["websocket", "polling"],
    auth: {
      token,
    },
  });
}
