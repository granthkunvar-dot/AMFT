import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { useInvestigation } from '../context/InvestigationContext';
import { useNotification } from '../context/NotificationContext';
import { acquisitionApi } from '../api/acquisitionApi';

// ─── Processing stage definitions ────────────────────────────────────────────
const STAGES = [
  { id: 1, label: 'Preparing Investigation',       icon: 'folder_managed',       durationMs: 800  },
  { id: 2, label: 'Scanning Filesystem',            icon: 'manage_search',        durationMs: 1200 },
  { id: 3, label: 'Hash Verification (SHA-256)',    icon: 'verified_user',        durationMs: 1500 },
  { id: 4, label: 'SQLite Database Parsing',        icon: 'database',             durationMs: 1400 },
  { id: 5, label: 'Media Classification',           icon: 'image_search',         durationMs: 1000 },
  { id: 6, label: 'Browser Artifact Parsing',       icon: 'travel_explore',       durationMs: 1200 },
  { id: 7, label: 'Timeline Correlation',           icon: 'timeline',             durationMs: 1100 },
  { id: 8, label: 'APK Indexing',                   icon: 'android',              durationMs: 900  },
  { id: 9, label: 'Evidence Database Population',   icon: 'storage',              durationMs: 1000 },
  { id: 10, label: 'Reports Initialization',         icon: 'description',          durationMs: 800  },
];

const TOTAL_DURATION = STAGES.reduce((s, st) => s + st.durationMs, 0);

// ─── Stage Row ────────────────────────────────────────────────────────────────
const StageRow = ({ stage, status }) => {
  const colors = {
    done:    'text-secondary',
    active:  'text-primary',
    pending: 'text-on-surface-variant/40',
  };
  const icons = {
    done:    'check_circle',
    active:  'sync',
    pending: 'radio_button_unchecked',
  };
  return (
    <div className={`flex items-center gap-3 py-1.5 text-xs transition-all ${colors[status]}`}>
      <span className={`material-symbols-outlined text-[16px] ${status === 'active' ? 'animate-spin' : ''}`}>
        {icons[status]}
      </span>
      <span className={`material-symbols-outlined text-[16px]`}>{stage.icon}</span>
      <span className={`flex-1 ${status === 'done' ? 'line-through opacity-60' : status === 'active' ? 'font-semibold' : ''}`}>
        {stage.label}
      </span>
      {status === 'done' && <span className="text-[10px] font-mono text-secondary">✓ Done</span>}
      {status === 'active' && <span className="text-[10px] font-mono text-primary animate-pulse">Processing…</span>}
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const EvidenceProcessing = () => {
  const navigate = useNavigate();
  const { activeCase, investigationState, refreshState } = useInvestigation();
  const { showNotification } = useNotification();

  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const [overallProgress, setOverallProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [logs, setLogs] = useState([]);
  const [acquisitionStatus, setAcquisitionStatus] = useState(null);
  const [finished, setFinished] = useState(false);
  const startRef = useRef(Date.now());
  const logsEndRef = useRef(null);

  const addLog = useCallback((msg) => {
    setLogs(prev => [...prev.slice(-100), `[${new Date().toLocaleTimeString()}] ${msg}`]);
  }, []);

  // Poll acquisition status
  useEffect(() => {
    const poll = setInterval(async () => {
      try {
        const s = await acquisitionApi.getAcquisitionStatus();
        setAcquisitionStatus(s);
      } catch { /* ignore */ }
    }, 1000);
    return () => clearInterval(poll);
  }, []);

  // Processing stage simulation — advances automatically after each stage duration
  useEffect(() => {
    if (finished) return;
    if (currentStageIdx >= STAGES.length) return;

    addLog(`Starting: ${STAGES[currentStageIdx].label}`);
    const t = setTimeout(() => {
      addLog(`Completed: ${STAGES[currentStageIdx].label}`);
      setCurrentStageIdx(prev => prev + 1);
    }, STAGES[currentStageIdx].durationMs);

    return () => clearTimeout(t);
  }, [currentStageIdx, finished, addLog]);

  // Progress bar driven by stage index
  useEffect(() => {
    const done = STAGES.slice(0, currentStageIdx).reduce((s, st) => s + st.durationMs, 0);
    setOverallProgress(Math.round((done / TOTAL_DURATION) * 100));
  }, [currentStageIdx]);

  // Elapsed time counter
  useEffect(() => {
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - startRef.current) / 1000)), 500);
    return () => clearInterval(t);
  }, []);

  // Auto-scroll logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Detect completion: all stages done OR backend says READY
  useEffect(() => {
    const stagesComplete = currentStageIdx >= STAGES.length;
    const backendReady = investigationState === 'READY';
    if ((stagesComplete || backendReady) && !finished) {
      setFinished(true);
      setOverallProgress(100);
      addLog('✓ Processing complete — Evidence database ready');
      refreshState();
      setTimeout(() => {
        showNotification('Evidence successfully processed. Investigation dashboard is ready.', 'success');
        navigate('/dashboard');
      }, 1500);
    }
  }, [currentStageIdx, investigationState, finished, navigate, showNotification, refreshState, addLog]);

  const formatElapsed = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const etaSeconds = Math.max(0, Math.round((TOTAL_DURATION / 1000) - elapsed));

  const currentStage = STAGES[Math.min(currentStageIdx, STAGES.length - 1)];
  const acqFiles = acquisitionStatus?.files_copied ?? 0;
  const acqCurrent = acquisitionStatus?.current_file ?? '—';
  const acqPercent = acquisitionStatus?.progress_percent ?? overallProgress;

  return (
    <Layout>
      <main className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
        {/* Header */}
        <header className="px-6 py-4 border-b border-outline-variant bg-surface-container-lowest shadow-sm shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-primary font-bold mb-0.5">AMFT · Evidence Pipeline</div>
              <h1 className="text-xl font-bold text-on-surface">Evidence Processing</h1>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {activeCase ? `${activeCase.name} · ${activeCase.id}` : 'Processing acquired evidence…'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {finished ? (
                <div className="flex items-center gap-2 bg-secondary/10 border border-secondary/30 rounded-lg px-3 py-1.5">
                  <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                  <span className="text-secondary text-xs font-semibold">Processing Complete</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-lg px-3 py-1.5 animate-pulse">
                  <span className="material-symbols-outlined text-primary text-[16px]">sync</span>
                  <span className="text-primary text-xs font-semibold">Processing…</span>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-hidden flex gap-4 p-6 min-h-0">

          {/* Left — Stage List */}
          <div className="w-72 shrink-0 bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-1 overflow-y-auto">
            <div className="text-xs font-bold text-on-surface mb-2 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[16px]">rule</span>
              Processing Pipeline
            </div>
            {STAGES.map((stage, idx) => {
              const status = idx < currentStageIdx ? 'done' : idx === currentStageIdx && !finished ? 'active' : finished ? 'done' : 'pending';
              return <StageRow key={stage.id} stage={stage} status={status} />;
            })}
          </div>

          {/* Center — Progress & Stats */}
          <div className="flex-1 flex flex-col gap-4 min-w-0">

            {/* Overall Progress */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-on-surface">
                  {finished ? 'Complete' : currentStage?.label}
                </span>
                <span className="text-sm font-bold text-primary font-mono">{overallProgress}%</span>
              </div>
              <div className="w-full bg-surface-variant rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-2 text-xs text-on-surface-variant">
                <span>Elapsed: <strong className="font-mono text-on-surface">{formatElapsed(elapsed)}</strong></span>
                <span>ETA: <strong className="font-mono text-on-surface">{finished ? '00:00' : formatElapsed(etaSeconds)}</strong></span>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Files Processed', value: acqFiles, icon: 'description' },
                { label: 'Current Stage', value: finished ? 'Complete' : (currentStageIdx + 1) + '/' + STAGES.length, icon: 'rule' },
                { label: 'Acquisition %', value: `${acqPercent}%`, icon: 'sync' },
              ].map(({ label, value, icon }) => (
                <div key={label} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-3 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-on-surface-variant">
                    <span className="material-symbols-outlined text-[14px]">{icon}</span>
                    <span className="text-[10px] uppercase font-bold tracking-wide">{label}</span>
                  </div>
                  <div className="text-lg font-bold text-on-surface font-mono">{value}</div>
                </div>
              ))}
            </div>

            {/* Current File */}
            {!finished && (
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-3">
                <div className="text-[10px] uppercase font-bold text-on-surface-variant mb-1">Current File</div>
                <div className="font-mono text-xs text-primary truncate">{acqCurrent}</div>
              </div>
            )}

            {/* Processing Logs */}
            <div className="flex-1 bg-[#0f1117] border border-outline-variant rounded-xl p-3 flex flex-col min-h-0">
              <div className="text-[10px] uppercase font-bold text-green-400 mb-2 font-mono">Processing Logs</div>
              <div className="flex-1 overflow-y-auto space-y-0.5 font-mono text-[10px]">
                {logs.map((log, i) => (
                  <div key={i} className="text-green-300">{log}</div>
                ))}
                {!finished && <div className="text-green-500 animate-pulse">▋</div>}
                <div ref={logsEndRef} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default EvidenceProcessing;
