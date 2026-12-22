import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 10000,
  headers: { "Content-Type": "application/json" }
});

export const getDevices = async () => {
  const response = await api.get("/devices");
  return response.data;
};

export const createDevice = async (device) => {
  const response = await api.post("/devices", device);
  return response.data;
};

export const updateDevice = async (id, device) => {
  const response = await api.put(`/devices/${id}`, device);
  return response.data;
};

export const deleteDevice = async (id) => {
  const response = await api.delete(`/devices/${id}`);
  return response.data;
};
