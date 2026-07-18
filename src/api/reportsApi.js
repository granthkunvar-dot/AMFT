import axiosInstance from './axios';

export const reportsApi = {
  generateReport: async (caseId, format, caseData) => {
    const config = {};
    if (format === 'pdf') {
      config.responseType = 'blob';
    }
    const response = await axiosInstance.post('/reports/generate', {
      case_id: caseId,
      format: format,
      case_data: caseData
    }, config);
    return response.data;
  }
};
