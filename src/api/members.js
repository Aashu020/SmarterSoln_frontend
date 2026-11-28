
import client from "./client.js";

export const fetchMembers = () =>
  client.get("/members").then((res) => res.data.data);

export const createMember = (body) =>
  client.post("/members", body).then((res) => res.data.data);

export const updateMember = (id, body) =>
  client.patch(`/members/${id}`, body).then((res) => res.data.data);

export const deleteMember = (id) =>
  client.delete(`/members/${id}`).then((res) => res.data);

