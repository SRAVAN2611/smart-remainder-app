import api, { unwrapApiResponse } from "./api";

export const authService = {
  register: async (payload) => unwrapApiResponse(await api.post("/auth/register", payload)),
  login: async (payload) => unwrapApiResponse(await api.post("/auth/login", payload)),
  getCurrentUser: async () => unwrapApiResponse(await api.get("/auth/me")),
};

export default authService;
