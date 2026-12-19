import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const getDevices = async () => {
  const response = await API.get("/devices");
  return response.data;
};

export const addDevice = async (device) => {
  const response = await API.post("/devices", device);
  return response.data;
};

export const deleteDevice = async (id) => {
  const response = await API.delete(`/devices/${id}`);
  return response.data;
};