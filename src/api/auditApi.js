import api from './axios';

export const auditApi = {
  getLogs: async () => {
    const response = await api.get('/audit/');
    return response.data;
  }
};
