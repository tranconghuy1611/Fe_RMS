import axios from "axios";

const authApi = axios.create({
  baseURL: "/api", // dùng proxy Vite
});

// LOGIN
export const loginApi = (data) =>
  authApi.post("/auth/login", data);

// REFRESH TOKEN
export const refreshTokenApi = (refreshToken) =>
  authApi.post("/auth/refresh-token", { refreshToken });

export default authApi;
