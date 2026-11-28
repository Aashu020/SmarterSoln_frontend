import client from "./client.js";

export const fetchDashboardStats = async () => {
  const response = await client.get("/dashboard/stats");
  return response.data.data;
};