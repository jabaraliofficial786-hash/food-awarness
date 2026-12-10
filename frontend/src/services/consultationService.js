import api from "./api";

export const submitConsultation = (data) => api.post("/consultations", data).then((r) => r.data);
export const getMyConsultation = () => api.get("/consultations/my").then((r) => r.data);
export const getConsultations = (params) => api.get("/consultations", { params }).then((r) => r.data);
export const getConsultationById = (id) => api.get(`/consultations/${id}`).then((r) => r.data);
export const updateConsultation = (id, data) => api.put(`/consultations/${id}`, data).then((r) => r.data);
export const assignAdviser = (id, adviserId) =>
  api.put(`/consultations/${id}/assign-adviser`, { adviserId }).then((r) => r.data);
