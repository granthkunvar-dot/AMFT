import api from './axios';

export const evidenceApi = {
  getEvidenceData: async () => {
    const response = await api.get('/evidence');
    return response.data;
  },
  getEvidenceFiles: async (caseId) => {
    const response = await api.get(`/evidence/${caseId}/files`);
    return response.data;
  },
  getCaseState: async (caseId) => {
    const response = await api.get(`/cases/${caseId}/state`);
    return response.data;
  },
};
