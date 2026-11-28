
import client from "./client.js";

export const changePassword = async (data) => {
  const response = await client.patch("/auth/change-password", data);
  return response.data;
};

export const updateProfile = async (data) => {
  const response = await client.patch("/auth/profile", data);
  return response.data;
};