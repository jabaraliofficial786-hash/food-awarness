import api from "./api";

export const getMessages = (consultationId) => api.get(`/messages/${consultationId}`).then((r) => r.data);
export const getUnread = () => api.get("/messages/unread").then((r) => r.data);
export const markConsultationRead = (consultationId) =>
  api.put(`/messages/consultation/${consultationId}/read`).then((r) => r.data);
