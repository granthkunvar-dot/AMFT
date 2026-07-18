import { useState, useEffect, useCallback } from 'react';
import { acquisitionApi } from '../api/acquisitionApi';

export function useAcquisition() {
  const [status, setStatus] = useState({ status: 'idle' });
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);

  const fetchHistory = useCallback(async () => {
    try {
      const res = await acquisitionApi.getAcquisitionHistory();
      setHistory(res.history || []);
    } catch (err) {
      console.error("Failed to fetch acquisition history", err);
    }
  }, []);

  const fetchStatus = useCallback(async () => {
    try {
      const res = await acquisitionApi.getAcquisitionStatus();
      setStatus(res);
    } catch (err) {
      console.error("Failed to fetch acquisition status", err);
    }
  }, []);

  // Poll status while running
  useEffect(() => {
    let intervalId;
    if (status?.status === 'running' || status?.status === 'starting') {
      intervalId = setInterval(async () => {
        try {
          const newStatus = await acquisitionApi.getAcquisitionStatus();
          setStatus(newStatus);
          
          if (newStatus.status === 'completed' || newStatus.status === 'failed') {
            fetchHistory(); // refresh history when done
          }
        } catch (err) {
          console.error("Failed to fetch acquisition status", err);
        }
      }, 1000); // 1 second updates for smooth progress
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [status?.status, fetchHistory]);

  // Initial load
  useEffect(() => {
    fetchStatus();
    fetchHistory();
  }, [fetchStatus, fetchHistory]);

  const startAcquisition = async (serial, caseId, directories) => {
    try {
      setError(null);
      const initialStatus = await acquisitionApi.startAcquisition(serial, caseId, directories);
      setStatus(initialStatus);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || "Failed to start acquisition");
    }
  };

  return {
    status,
    history,
    error,
    startAcquisition,
    refreshStatus: fetchStatus
  };
}
