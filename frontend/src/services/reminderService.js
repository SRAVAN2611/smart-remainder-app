import api, { unwrapApiResponse } from "./api";

export const reminderService = {
  getAll: async (params) => unwrapApiResponse(await api.get("/reminders", { params })),
  create: async (payload) => unwrapApiResponse(await api.post("/reminders", payload)),
  update: async (id, payload) => unwrapApiResponse(await api.put(`/reminders/${id}`, payload)),
  remove: async (id) => unwrapApiResponse(await api.delete(`/reminders/${id}`)),
  reorder: async (reminderIds) =>
    unwrapApiResponse(
      await api.patch("/reminders/reorder", {
        reminder_ids: reminderIds,
      })
    ),
};

export default reminderService;
