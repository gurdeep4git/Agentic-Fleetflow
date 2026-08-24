const BASE_URL = `http://localhost:8000`;

export const API_ENDPOINTS = {
  vehicles: {
    list: `${BASE_URL}/vehicles`,
    columns: `${BASE_URL}/vehicleColumns`,
    details: (id) => `${BASE_URL}/vehicles/${id}`,
    create: `${BASE_URL}/vehicles`,
    update: (id) => `${BASE_URL}/vehicles/${id}`,
    options: `${BASE_URL}/vehicleOptions`
  },
  drivers: {
    list: `${BASE_URL}/drivers`,
    columns: `${BASE_URL}/driverColumns`,
    details: (id) => `${BASE_URL}/drivers/${id}`,
    create: `${BASE_URL}/drivers`,
    update: (id) => `${BASE_URL}/drivers/${id}`,
    options: `${BASE_URL}/driverOptions`
  },
  clients: {
    list: `${BASE_URL}/clients`,
    columns: `${BASE_URL}/clientColumns`,
    details: (id) => `${BASE_URL}/clients/${id}`,
    create: `${BASE_URL}/clients`,
    update: (id) => `${BASE_URL}/clients/${id}`,
    options: `${BASE_URL}/clientOptions`
  },
  trips: {
    list: `${BASE_URL}/trips`,
    create: `${BASE_URL}/trips`,
  },
  chat:`${BASE_URL}/chat`
};
