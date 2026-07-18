import api from './axios';

export const settingsApi = {
  getSettings: async () => {
    const response = await api.get('/settings/');
    return response.data;
  },
  updateSettings: async (updates) => {
    const response = await api.patch('/settings/', updates);
    return response.data;
  }
};
