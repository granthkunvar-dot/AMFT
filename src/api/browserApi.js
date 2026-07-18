import api from './axios';

export const browserApi = {
  getBrowserData: async () => {
    const response = await api.get('/browser');
    return response.data;
  }
};
