/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import api from '../api/axios';

const InvestigationContext = createContext(null);

const STORAGE_KEY = 'amft_active_case';

const DEFAULT_EVIDENCE_STATS = {
  state: 'WAITING_FOR_EVIDENCE',
  evidenceCount: 0,
  hasChrome: false,
  hasMedia: false,
  hasApk: false,
  hasWhatsapp: false,
  hasTimeline: false,
  processingComplete: false,
  processingStage: null,
  processingProgress: 0,
  lastUpdated: null,
  error: null,
};

export const useInvestigation = () => {
  const ctx = useContext(InvestigationContext);
  if (!ctx) throw new Error('useInvestigation must be used within an InvestigationProvider');
  return ctx;
};

export const InvestigationProvider = ({ children }) => {
  const [activeCase, setActiveCaseState] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [evidenceStats, setEvidenceStats] = useState(DEFAULT_EVIDENCE_STATS);
  const pollRef = useRef(null);

  // Persist activeCase to localStorage
  useEffect(() => {
    try {
      if (activeCase) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(activeCase));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch { /* ignore */ }
  }, [activeCase]);

  const fetchState = useCallback(async (caseId) => {
    if (!caseId) return;
    try {
      const res = await api.get(`/cases/${caseId}/state`);
      setEvidenceStats(prev => ({ ...DEFAULT_EVIDENCE_STATS, ...prev, ...res.data }));
    } catch {
      // Backend may not have the case directory yet; stay at defaults
    }
  }, []);

  // Poll when acquiring or processing
  useEffect(() => {
    if (pollRef.current) clearInterval(pollRef.current);
    if (!activeCase) {
      setEvidenceStats(DEFAULT_EVIDENCE_STATS);
      return;
    }

    // Initial fetch
    fetchState(activeCase.id);

    const activePollStates = ['ACQUIRING', 'PROCESSING', 'WAITING_FOR_EVIDENCE'];
    pollRef.current = setInterval(() => {
      fetchState(activeCase.id);
    }, activePollStates.includes(evidenceStats.state) ? 2000 : 10000);

    return () => clearInterval(pollRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCase?.id, evidenceStats.state, fetchState]);

  const setActiveCase = useCallback((caseItem) => {
    setActiveCaseState(caseItem);
    setEvidenceStats(DEFAULT_EVIDENCE_STATS);
  }, []);

  const clearCase = useCallback(() => {
    setActiveCaseState(null);
    setEvidenceStats(DEFAULT_EVIDENCE_STATS);
  }, []);

  const refreshState = useCallback(() => {
    if (activeCase?.id) fetchState(activeCase.id);
  }, [activeCase?.id, fetchState]);

  const isCaseLoaded = activeCase !== null;
  const investigationState = evidenceStats.state;

  return (
    <InvestigationContext.Provider
      value={{
        activeCase,
        setActiveCase,
        clearCase,
        isCaseLoaded,
        investigationState,
        evidenceStats,
        refreshState,
      }}
    >
      {children}
    </InvestigationContext.Provider>
  );
};
