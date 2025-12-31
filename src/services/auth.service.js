import { loginApi, refreshTokenApi as refreshApi } from "./authApi";

// LOGIN
export const login = async (data) => {
  const res = await loginApi(data);
  return res.data;
};

// REFRESH TOKEN
export const refreshToken = async (refreshToken) => {
  const res = await refreshApi(refreshToken);
  return res.data;
};
