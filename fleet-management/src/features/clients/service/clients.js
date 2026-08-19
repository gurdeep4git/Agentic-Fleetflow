import { API_ENDPOINTS } from "../../../apis";
import axios from "axios";

export const clientService = {
  getClientColumns: async () => {
    const response = await axios.get(API_ENDPOINTS.clients.columns);
    return response.data;
  },

  getClients: async () => {
    const response = await axios.get(API_ENDPOINTS.clients.list);
    return response.data;
  },

  getClientById: async (id) => {
    const response = await axios.get(API_ENDPOINTS.clients.details(id));
    return response.data;
  },

  createClient: async (payload) => {
    const response = await axios.post(API_ENDPOINTS.clients.create, payload);
    return response.data;
  },

  updateClient: async (id, payload) => {
    const response = await axios.put(API_ENDPOINTS.clients.update(id), payload);
    return response.data;
  },

  deleteClient: async (id) => {
    const response = await axios.delete(API_ENDPOINTS.clients.details(id));
    return response.data;
  },

  getClientOptions: async () => {
    const response = await axios.get(API_ENDPOINTS.clients.options);
    return response.data;
  },
};
