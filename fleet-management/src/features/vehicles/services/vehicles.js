import { API_ENDPOINTS } from "../../../apis";
import axios from "axios";

export const vehicleService = {
  getVehicleColumns: async () => {
    const response = await axios.get(API_ENDPOINTS.vehicles.columns);
    return response.data;
  },

  getVehicles: async () => {
    const response = await axios.get(API_ENDPOINTS.vehicles.list);
    return response.data;
  },

  getVehicleById: async (id) => {
    const response = await axios.get(API_ENDPOINTS.vehicles.details(id));
    return response.data;
  },

  createVehicle: async (payload) => {
    const response = await axios.post(API_ENDPOINTS.vehicles.create, payload);
    return response.data;
  },

  updateVehicle: async (id, payload) => {
    const response = await axios.put(
      API_ENDPOINTS.vehicles.update(id),
      payload,
    );
    return response.data;
  },

  getVehicleOptions: async () => {
    const response = await axios.get(API_ENDPOINTS.vehicles.options);
    return response.data;
  },
};
