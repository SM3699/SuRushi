import axios from "axios";
import API_URL from "../config/api";

const TOKEN_STORAGE_KEY = "surushi_token";

export const captureTokenFromHash = () => {
  if (typeof window === "undefined") return;
  const hash = window.location.hash || "";
  if (hash.startsWith("#token=")) {
    const token = decodeURIComponent(hash.slice(7)).trim();
    if (token) {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    }
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }
};

export const setStoredToken = (token) => {
  if (token) {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  }
};

export const getStoredToken = () => {
  return sessionStorage.getItem(TOKEN_STORAGE_KEY);
};

export const clearStoredToken = () => {
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
};

const apiClient = axios.create({
  baseURL: `${API_URL}/api`,
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
