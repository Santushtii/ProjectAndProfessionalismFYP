import { api } from "./api";

export const registerUser = async (
  data: any
) => {
  return api.post(
    "/api/auth/register",
    data
  );
};

export const loginUser = async (
  data: any
) => {
  return api.post(
    "/api/auth/login",
    data
  );
};