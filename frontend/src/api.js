import axios from "axios";

const BASE = "http://localhost:5000/api";

// ─── Users ────────────────────────────────────────────────────────────────────
export const getUsers = () => axios.get(`${BASE}/users`).then((r) => r.data);
export const createUser = (data) => axios.post(`${BASE}/users`, data).then((r) => r.data);
export const updateUser = (id, data) => axios.put(`${BASE}/users/${id}`, data).then((r) => r.data);
export const deleteUser = (id) => axios.delete(`${BASE}/users/${id}`).then((r) => r.data);
export const verifyPin = (id, pin) =>
  axios.post(`${BASE}/users/${id}/verify-pin`, { pin }).then((r) => r.data);

// ─── Content ──────────────────────────────────────────────────────────────────
export const getContent = (params = {}) =>
  axios.get(`${BASE}/content`, { params }).then((r) => r.data);
export const getFeatured = () => axios.get(`${BASE}/content/featured`).then((r) => r.data);
export const getContentById = (id) => axios.get(`${BASE}/content/${id}`).then((r) => r.data);
export const getGenres = () => axios.get(`${BASE}/genres`).then((r) => r.data);

export const addContent = (formData) =>
  axios.post(`${BASE}/content`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  }).then((r) => r.data);

export const updateContent = (id, formData) =>
  axios.put(`${BASE}/content/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  }).then((r) => r.data);

export const deleteContent = (id) =>
  axios.delete(`${BASE}/content/${id}`).then((r) => r.data);

// ─── My List ──────────────────────────────────────────────────────────────────
export const getMyList = (userId) =>
  axios.get(`${BASE}/mylist/${userId}`).then((r) => r.data);
export const addToMyList = (userId, contentId) =>
  axios.post(`${BASE}/mylist/${userId}/${contentId}`).then((r) => r.data);
export const removeFromMyList = (userId, contentId) =>
  axios.delete(`${BASE}/mylist/${userId}/${contentId}`).then((r) => r.data);
