import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 10000,
  headers: { "Content-Type": "application/json" }
});

export const getDevices = async () => (await api.get("/devices")).data;
export const createDevice = async (device) => (await api.post("/devices", device)).data;
export const updateDevice = async (id, device) => (await api.put(`/devices/${id}`, device)).data;
export const deleteDevice = async (id) => (await api.delete(`/devices/${id}`)).data;
export const monitorDevice = async (id) => (await api.post(`/devices/${id}/monitor`)).data;
export const getMonitoringHistory = async (id, limit = 50) =>
  (await api.get(`/monitoring/${id}`, { params: { limit } })).data;

export const getIncidents = async () => (await api.get("/incidents")).data;
export const createIncident = async (incident) => (await api.post("/incidents", incident)).data;
export const updateIncidentStatus = async (id, status) =>
  (await api.patch(`/incidents/${id}/status`, { status })).data;
