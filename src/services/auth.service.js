import api from "./api";

export const login = (payload) => {
  return api.post("/auth/login", payload);
};
export const refreshTokenApi = (refreshToken) => {
  return api.post("/auth/refresh-token", {
    refreshToken,
  });
};

export const logout = () => {
  localStorage.clear();
};
