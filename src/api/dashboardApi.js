import api from './axios';

export const dashboardApi = {
  getDashboard: async () => {
    const response = await api.get('/dashboard');
    return response.data;
  },
  search: async (query) => {
    const response = await api.get(`/dashboard/search?q=${encodeURIComponent(query)}`);
    return response.data;
  }
};
