import api, { unwrapApiResponse } from "./api";

export const adminService = {
  getOverview: async () => unwrapApiResponse(await api.get("/admin/overview")),
};

export default adminService;
