import api from './axios';

export const mediaApi = {
  getMediaData: async () => {
    const response = await api.get('/media');
    return response.data;
  }
};
