// services/api.js
import axios from "axios";
import { useAuthStore } from "../store/auth.store";
import { refreshTokenApi } from "./authApi";

const api = axios.create({
  baseURL: "/api", // proxy Vite
});

// Gắn token vào request trừ auth
api.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();

  if (
    accessToken &&
    !config.url.includes("/auth/login") &&
    !config.url.includes("/auth/refresh") &&
    !config.url.includes("/candidates")
  ) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }


  return config;
});

// Tự refresh token khi 401
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;
    const { refreshToken, updateAccessToken, logout } =
      useAuthStore.getState();

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const res = await refreshTokenApi(refreshToken);
        const newAccessToken = res.data.data.accessToken;

        updateAccessToken(newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return api(originalRequest);
      } catch (err) {
        logout();
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
