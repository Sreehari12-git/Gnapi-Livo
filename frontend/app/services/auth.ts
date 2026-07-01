import { api } from "./api";

export const adminRegister = async (
  email: string,
  password: string
) => {
  const response = await api.post("/auth/admin/register", {
    email,
    password,
  });

  return response.data;
};

export const adminLogin = async (
  email: string,
  password: string
) => {
  const response = await api.post("/auth/admin/login", {
    email,
    password,
  });

  return response.data;
};

