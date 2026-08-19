import { API_ENDPOINTS } from "../../../apis";
import axios from "axios";

export const tripService = {
  getTrips: async () => {
    const response = await axios.get(API_ENDPOINTS.trips.list);
    return response.data;
  },

  createTrip: async (payload) => {
    const totalExpenses = payload.expenses.reduce(
      (total, expense) => total + Number(expense.amount),
      0,
    );

    const profit = Number(payload.fare) - totalExpenses;

    const newPayload = {
      ...payload,
      totalExpenses,
      profit,
    };

    const response = await axios.post(API_ENDPOINTS.trips.create, newPayload);
    return response.data;
  },
};
