import api from "./api";

export const getContentBySlug = (slug) => api.get(`/content/${slug}`).then((r) => r.data);
export const getAllContent = () => api.get("/content").then((r) => r.data);
