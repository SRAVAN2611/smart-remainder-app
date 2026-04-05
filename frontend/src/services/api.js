import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export function unwrapApiResponse(response) {
  return response?.data?.data ?? {};
}

export function getApiErrorMessage(error, fallbackMessage) {
  const responseMessage = error?.response?.data?.message;
  if (responseMessage) {
    return responseMessage;
  }

  if (error?.code === "ECONNABORTED") {
    return "The Smart Reminder API took too long to respond. Please try again.";
  }

  const currentOrigin = typeof window !== "undefined" ? window.location.origin : null;
  if (!error?.response) {
    if (currentOrigin && currentOrigin !== "http://localhost:5173") {
      return `Can't reach the API from ${currentOrigin}. Open the app from http://localhost:5173 or make sure the backend is running.`;
    }

    return "Can't reach the Smart Reminder API. Make sure the backend is running on http://localhost:5000.";
  }

  return fallbackMessage;
}

export default api;
