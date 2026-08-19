import { API_ENDPOINTS } from "../../../apis";
import axios from "axios";

export const driverService = {
  getDriverColumns: async () => {
    const response = await axios.get(API_ENDPOINTS.drivers.columns);
    return response.data;
  },

  getDrivers: async () => {
    const response = await axios.get(API_ENDPOINTS.drivers.list);
    return response.data;
  },

  getDriverById: async (id) => {
    const response = await axios.get(API_ENDPOINTS.drivers.details(id));
    return response.data;
  },

  createDriver: async (payload) => {
    const response = await axios.post(API_ENDPOINTS.drivers.create, payload);
    return response.data;
  },

  updateDriver: async (id, payload) => {
    const response = await axios.put(API_ENDPOINTS.drivers.update(id), payload);
    return response.data;
  },

  getDriverOptions: async () => {
    const response = await axios.get(API_ENDPOINTS.drivers.options);
    return response.data;
  },
};
