import axios from 'axios';

const API_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const itemsAPI = {
  getAll: () => api.get('/items/'),
  getOne: (id) => api.get(`/items/${id}`),
  create: (item) => api.post('/items/1', item),
  update: (id, item) => api.put(`/items/${id}`, item),
  delete: (id) => api.delete(`/items/${id}`),
};

export default api;
