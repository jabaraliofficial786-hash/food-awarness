import api from "./api";

export const getFoods = (params) => api.get("/foods", { params }).then((r) => r.data);
export const getFoodById = (id) => api.get(`/foods/${id}`).then((r) => r.data);
export const createFood = (formData) =>
  api.post("/foods", formData, { headers: { "Content-Type": "multipart/form-data" } }).then((r) => r.data);
export const updateFood = (id, formData) =>
  api.put(`/foods/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } }).then((r) => r.data);
export const deleteFood = (id) => api.delete(`/foods/${id}`).then((r) => r.data);
