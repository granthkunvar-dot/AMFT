import api from './axios';

export const profilingApi = {
  getProfile: async (caseId) => {
    const response = await api.get('/profiling/', {
      params: { case_id: caseId }
    });
    return response.data;
  },
  // Future method for uploading zip
  uploadTakeout: async (file, caseId) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/profiling/import', formData, {
      params: { case_id: caseId },
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }
};
