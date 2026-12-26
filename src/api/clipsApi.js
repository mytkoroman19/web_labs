import axios from "axios";

export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";

const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 10000,
});

const withImageUrl = (clip) => ({ ...clip, image: `${API_URL}/${clip.image}` });

export async function getClips(params = {}, signal) {
  const { data } = await api.get("/clips", { params, signal });
  return data.map(withImageUrl);
}

export async function getClipById(id, signal) {
  const { data } = await api.get(`/clips/${id}`, { signal });
  return withImageUrl(data);
}

export async function getFilterOptions(signal) {
  const { data } = await api.get("/filters", { signal });
  return data;
}

export async function getTotalViews(params = {}, signal) {
  const { data } = await api.get("/clips/total", { params, signal });
  return data;
}

export async function createClip(clip) {
  const { data } = await api.post("/clips", clip);
  return withImageUrl(data);
}

export async function updateClip(id, changes) {
  const { data } = await api.put(`/clips/${id}`, changes);
  return withImageUrl(data);
}

export async function deleteClip(id) {
  await api.delete(`/clips/${id}`);
}

export function isRequestCanceled(error) {
  return axios.isCancel(error);
}

export function isNotFound(error) {
  return error.response?.status === 404;
}

export function getErrorMessage(error) {
  const body = error.response?.data;
  if (body?.errors) return body.errors.join(" ");
  if (body?.error) return body.error;
  if (error.request) return "Server is not responding. Check that the backend is running.";
  return error.message;
}
