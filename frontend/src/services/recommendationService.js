import api from "./api";

export const getRecommendation = (consultationId) =>
  api.get(`/recommendations/consultation/${consultationId}`).then((r) => r.data);
export const saveRecommendation = (data) => api.post("/recommendations", data).then((r) => r.data);
