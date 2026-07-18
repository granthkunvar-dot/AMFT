import { useState, useEffect, useCallback } from 'react';
import { evidenceApi } from '../api/evidenceApi';

export function useEvidence(caseId) {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFiles = useCallback(async () => {
    if (!caseId) {
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      const res = await evidenceApi.getEvidenceFiles(caseId);
      setFiles(res.files || []);
    } catch (err) {
      console.error("Failed to fetch evidence files", err);
      setError(err.message || 'Failed to fetch evidence files');
    } finally {
      setLoading(false);
    }
  }, [caseId]);

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  return {
    files,
    loading,
    error,
    refresh: fetchFiles
  };
}
