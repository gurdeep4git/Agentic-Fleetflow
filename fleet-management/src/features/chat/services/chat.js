import axios from "axios";
import { API_ENDPOINTS } from "../../../apis";

export const chatService = {
  sendMessage: async (message) => {
    const response = await axios.post(
      API_ENDPOINTS.chat,
      {
        message
      }
    );

    return response.data;
  }
};