import api from './axios';

export const timelineApi = {
  getEvents: async () => {
    const response = await api.get('/timeline/');
    return response.data;
  }
};
