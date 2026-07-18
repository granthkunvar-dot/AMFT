import api from './axios';

export const caseApi = {
  getCases: async () => {
    const response = await api.get('/cases');
    return response.data;
  },

  createCase: async (caseData) => {
    const response = await api.post('/cases/', caseData);
    return response.data;
  }
};
