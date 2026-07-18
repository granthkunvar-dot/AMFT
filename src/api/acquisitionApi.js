import api from './axios';

export const acquisitionApi = {
  getAcquisitionData: async () => {
    const response = await api.get('/acquisition');
    return response.data;
  },

  startAcquisition: async (serial, case_id, directories) => {
    const response = await api.post('/acquisition/start', {
      serial,
      case_id,
      directories
    });
    return response.data;
  },

  getAcquisitionStatus: async () => {
    const response = await api.get('/acquisition/status');
    return response.data;
  },

  getAcquisitionHistory: async () => {
    const response = await api.get('/acquisition/history');
    return response.data;
  },

  getProcessingStages: async (caseId) => {
    const response = await api.get(`/cases/${caseId}/state`);
    return response.data;
  }
};
