import axios from "axios";

const rawUrl = (import.meta.env.VITE_API_URL || (import.meta.env.DEV
  ? "http://localhost:5001/api/v1"
  : "https://pulseworkai-backened.onrender.com/api/v1")).trim().replace(/\/+$/, "");
const baseURL = rawUrl.endsWith("/api/v1") ? rawUrl : `${rawUrl}/api/v1`;

const TOKEN_KEY = "pulsework_token";

export function getAuthToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAuthToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore storage failures in restricted browser environments
  }
}

const api = axios.create({ baseURL, withCredentials: true });

api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
