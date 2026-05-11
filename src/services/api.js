import axios from "axios";

const TOKEN_KEYS = ["token", "authToken", "routes-auth-token"];
const USER_KEYS = ["routes-auth-user", "user", "currentUser"];

function getStoredToken() {
  for (const key of TOKEN_KEYS) {
    const token = localStorage.getItem(key);

    if (token) {
      return token;
    }
  }

  return null;
}

function clearStoredAuth() {
  for (const key of [...TOKEN_KEYS, ...USER_KEYS]) {
    localStorage.removeItem(key);
  }
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearStoredAuth();

      if (window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    }

    return Promise.reject(error);
  },
);

export default api;
