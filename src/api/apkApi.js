import api from './axios';

export const apkApi = {
  getAnalysis: async () => {
    const response = await api.get('/apk/');
    return response.data;
  },
  uploadApk: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/apk/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }
};
