import { api } from "./api";

export const registerUser = async (
  data: any
) => {
  return api.post(
    "/api/auth/register",
    data
  );
};