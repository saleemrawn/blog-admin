import axios from "../lib/axios.js";

const api = {
  get: (endpoint) => axios.get(`${endpoint}`),
  post: (endpoint, body) => axios.post(`${endpoint}`, body),
  put: (endpoint, body) => axios.put(`${endpoint}`, body),
  patch: (endpoint, body) => axios.patch(`${endpoint}`, body),
  delete: (endpoint) => axios.delete(`${endpoint}`),
};

export default api;
