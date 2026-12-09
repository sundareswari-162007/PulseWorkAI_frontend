import axios from "axios";
const rawUrl = (import.meta.env.VITE_API_URL || (import.meta.env.DEV
  ? "http://localhost:5001/api/v1"
  : "https://pulseworkai-backened.onrender.com/api/v1")).trim().replace(/\/+$/, "");
const baseURL = rawUrl.endsWith("/api/v1") ? rawUrl : `${rawUrl}/api/v1`;
const api = axios.create({ baseURL, withCredentials: true });
export default api;
