
import client from "./client.js";

export const fetchTasks = (params) =>
  client.get("/tasks", { params }).then((r) => r.data);

export const createTask = (body) =>
  client.post("/tasks", body).then((r) => r.data.data);

export const updateTask = (id, body) =>
  client.put(`/tasks/${id}`, body).then((r) => r.data.data);

export const deleteTask = (id) =>
  client.delete(`/tasks/${id}`);
