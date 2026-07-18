import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { caseApi } from '../api/caseApi';
import { deviceApi } from '../api/deviceApi';
import { useInvestigation } from '../context/InvestigationContext';
import { useNotification } from '../context/NotificationContext';

// ─── Status colour helpers ────────────────────────────────────────────────────
const statusColors = {
  Collection: 'bg-primary/10 text-primary border-primary/20',
  Analysis: 'bg-[#8B5CF6]/10 text-[#8B5CF6] border-[#8B5CF6]/20',
  Reporting: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20',
  Archived: 'bg-surface-variant text-on-surface-variant border-outline-variant',
  Active: 'bg-secondary/10 text-secondary border-secondary/20',
};

const priorityDot = {
  Critical: 'bg-error',
  High: 'bg-[#F59E0B]',
  Medium: 'bg-primary',
  Low: 'bg-secondary',
};

// ─── Sub-components ───────────────────────────────────────────────────────────
const StatBand = ({ icon, label, value, color = 'text-primary' }) => (
  <div className="flex flex-col items-center gap-1 px-6 py-3">
    <span className={`material-symbols-outlined text-2xl ${color}`}>{icon}</span>
    <span className="text-xl font-bold text-on-surface">{value}</span>
    <span className="text-xs text-on-surface-variant">{label}</span>
  </div>
);

const CaseCard = ({ caseItem, onOpen }) => {
  const statusCls = statusColors[caseItem.status] || statusColors.Active;
  const dotCls = priorityDot[caseItem.priority] || 'bg-outline';
  return (
    <div
      onClick={() => onOpen(caseItem)}
      className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-3 cursor-pointer hover:border-primary hover:shadow-md transition-all group"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`w-2 h-2 rounded-full shrink-0 ${dotCls}`} />
          <span className="font-semibold text-on-surface text-sm truncate">{caseItem.name}</span>
        </div>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${statusCls}`}>
          {caseItem.status}
        </span>
      </div>
      <div className="text-xs text-on-surface-variant font-mono">{caseItem.id}</div>
      <div className="flex items-center justify-between text-xs text-on-surface-variant">
        <div className="flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px]">person</span>
          <span className="truncate max-w-[100px]">{caseItem.investigator}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px]">description</span>
          <span>{caseItem.evidenceCount ?? '—'}</span>
        </div>
      </div>
      <div className="pt-1 border-t border-outline-variant/60 flex items-center justify-between">
        <span className="text-[10px] text-outline">{caseItem.modified || caseItem.date}</span>
        <span className="text-primary text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
          Open <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
        </span>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const InvestigationHub = () => {
  const navigate = useNavigate();
  const { setActiveCase } = useInvestigation();
  const { showNotification } = useNotification();

  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [adbStatus, setAdbStatus] = useState(null);
  const [deviceCount, setDeviceCount] = useState(0);
  const [now, setNow] = useState(new Date());

  // Clock
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const loadCases = useCallback(async (retryCount = 0) => {
    try {
      setLoading(true);
      setError(null);
      const result = await caseApi.getCases();
      setCases(result.cases || []);
    } catch (err) {
      console.error("FastAPI cases fetch failed:", err);
      const errMsg = err.message || "Failed to load investigations";
      setError(errMsg);
      
      // Exponential backoff retry logic (limit to 3 retries: 1s, 2s, 4s)
      if (retryCount < 3) {
        const nextDelay = Math.pow(2, retryCount) * 1000;
        showNotification(`Connection lost. Retrying in ${nextDelay / 1000}s...`, "warning");
        setTimeout(() => {
          loadCases(retryCount + 1);
        }, nextDelay);
      } else {
        showNotification("Unable to establish connection to AMFT local server. Running in offline mode.", "error");
      }
    } finally {
      setLoading(false);
    }
  }, [showNotification]);

  useEffect(() => {
    loadCases();
    // Fetch ADB status quietly
    deviceApi.getAdbStatus().then(s => setAdbStatus(s)).catch(() => {});
    deviceApi.getDevices().then(d => setDeviceCount((d.devices || []).filter(x => x.status === 'device').length)).catch(() => {});
  }, [loadCases]);

  const handleOpen = useCallback((caseItem) => {
    setActiveCase(caseItem);
    showNotification(`Investigation loaded: ${caseItem.name}`, 'success');
    const hasEvidence = caseItem.evidenceCount && caseItem.evidenceCount !== '0' && caseItem.evidenceCount !== '0 MB' && caseItem.evidenceCount !== '—';
    if (hasEvidence) {
      navigate('/dashboard');
    } else {
      navigate('/acquisition');
    }
  }, [setActiveCase, showNotification, navigate]);

  const handleCreate = () => {
    navigate('/cases');
    setTimeout(() => showNotification('Create a new case using the Case Management panel', 'info'), 300);
  };

  const dateStr = now.toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const recentCases = [...cases].sort((a, b) => (b.modified || b.date || '').localeCompare(a.modified || a.date || '')).slice(0, 8);
  const activeCases = cases.filter(c => c.status !== 'Archived');

  const SkeletonCard = () => (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-3 animate-pulse">
      <div className="flex justify-between items-center">
        <div className="h-4 bg-outline-variant rounded w-2/3" />
        <div className="h-3.5 bg-outline-variant rounded w-1/4" />
      </div>
      <div className="h-3 bg-outline-variant rounded w-1/2" />
      <div className="h-3 bg-outline-variant rounded w-3/4" />
      <div className="pt-2 border-t border-outline-variant/60 flex items-center justify-between mt-1">
        <div className="h-3 bg-outline-variant rounded w-1/3" />
        <div className="h-3 bg-outline-variant rounded w-1/4" />
      </div>
    </div>
  );

  const ConnectionErrorCard = () => (
    <div className="col-span-full bg-[#3B2A2A]/20 border border-error/25 rounded-xl p-6 flex flex-col gap-3">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-error/10 flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-error text-3xl">cloud_off</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-on-surface">Unable to connect to local forensic server</h3>
          <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
            The AMFT local backend is currently offline. You can still initiate new configurations, import local evidence data files, or view help manuals in offline mode.
          </p>
          
          <div className="mt-3 bg-surface-container-low border border-outline-variant rounded-lg p-3 font-mono text-[10px] text-on-surface-variant flex flex-col gap-1">
            <div><strong className="text-outline">Service Endpoint:</strong> http://localhost:8000/api/v1/cases</div>
            <div><strong className="text-outline">Connection Status:</strong> ECONNREFUSED</div>
            <div><strong className="text-outline">Diagnostic:</strong> Start FastAPI by running <code className="bg-surface-container-highest px-1.5 py-0.5 rounded text-primary font-bold">uvicorn app.main:app --reload</code> inside the backend folder.</div>
          </div>
        </div>
      </div>
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => loadCases()}
          className="flex items-center gap-1.5 px-4 py-2 bg-error text-on-error rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined text-[14px]">refresh</span>
          Retry Connection
        </button>
      </div>
    </div>
  );

  return (
    <Layout>
      <main className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC] relative">
        {/* Fixed Background Pattern */}
        <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-30" />

        {/* ── Hero Banner ────────────────────────────────────────────── */}
        <div className="relative z-10 bg-surface-container-lowest border-b border-outline-variant px-8 py-5 shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-primary font-bold mb-1">
                AMFT · Android Mobile Forensic Tool
              </div>
              <h1 className="text-2xl font-bold text-on-surface">Investigation Hub</h1>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Select an existing investigation or create a new one to begin forensic analysis.
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="text-sm font-mono font-semibold text-on-surface">{timeStr}</div>
              <div className="text-xs text-on-surface-variant">{dateStr}</div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className={`w-2 h-2 rounded-full ${adbStatus?.available ? 'bg-secondary' : 'bg-outline'}`} />
                <span className="text-[10px] text-on-surface-variant">
                  ADB {adbStatus?.available ? 'Active' : 'Offline'}
                </span>
                <span className="text-outline mx-1">·</span>
                <span className="material-symbols-outlined text-[12px] text-on-surface-variant">smartphone</span>
                <span className="text-[10px] text-on-surface-variant">{deviceCount} device{deviceCount !== 1 ? 's' : ''} connected</span>
              </div>
            </div>
          </div>

          {/* Stats band */}
          <div className="flex items-center mt-4 bg-surface rounded-xl border border-outline-variant divide-x divide-outline-variant overflow-hidden w-fit">
            <StatBand icon="folder_managed" label="Total Cases" value={error ? '—' : (loading ? '—' : cases.length)} color="text-primary" />
            <StatBand icon="bolt" label="Active" value={error ? '—' : (loading ? '—' : activeCases.length)} color="text-secondary" />
            <StatBand icon="smartphone" label="Connected Devices" value={deviceCount} color="text-[#8B5CF6]" />
            <StatBand icon="security" label="System Status" value={error ? 'Offline' : 'Secure'} color={error ? 'text-error' : 'text-secondary'} />
          </div>
        </div>

        {/* ── Body ────────────────────────────────────────────────────── */}
        <div className="relative z-10 flex-1 overflow-y-auto px-8 py-6">

          {/* Action Row */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">history</span>
              Recent Investigations
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => loadCases()}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[14px]">refresh</span>
                Refresh
              </button>
              <button
                onClick={() => navigate('/cases')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[14px]">list</span>
                All Cases
              </button>
              <button
                onClick={handleCreate}
                className="flex items-center gap-1.5 px-4 py-1.5 text-xs bg-primary text-on-primary rounded-lg hover:opacity-90 transition-opacity font-semibold shadow-sm"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                New Investigation
              </button>
            </div>
          </div>

          {/* Cases grid containing skeletons, error cards, or case cards */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {loading && cases.length === 0 && (
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            )}

            {!loading && error && cases.length === 0 && (
              <ConnectionErrorCard />
            )}

            {!loading && !error && cases.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-12 gap-4">
                <span className="material-symbols-outlined text-5xl text-on-surface-variant">folder_open</span>
                <h3 className="text-base font-semibold text-on-surface">No Investigations Found</h3>
                <p className="text-sm text-on-surface-variant text-center max-w-xs">
                  Start your forensic workflow by creating a new investigation case.
                </p>
                <button
                  onClick={handleCreate}
                  className="flex items-center gap-2 px-5 py-2 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                  Create First Investigation
                </button>
              </div>
            )}

            {recentCases.map((c) => (
              <CaseCard key={c.id} caseItem={c} onOpen={handleOpen} />
            ))}
          </div>

          {/* Quick Start Guide */}
          <div className="mt-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <h3 className="text-sm font-bold text-on-surface mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px]">route</span>
              Forensic Investigation Workflow
            </h3>
            <div className="flex items-start gap-3 overflow-x-auto pb-2">
              {[
                { step: 1, icon: 'folder_managed', label: 'Create / Open Case', desc: 'Select or create an investigation case to activate the workspace.', route: '/cases' },
                { step: 2, icon: 'phonelink_setup', label: 'Acquire Evidence', desc: 'Connect the target device via ADB and run logical or physical acquisition.', route: '/acquisition' },
                { step: 3, icon: 'database', label: 'Explore Evidence', desc: 'Browse acquired files, verify SHA-256 hashes, and categorise artefacts.', route: '/explorer' },
                { step: 4, icon: 'timeline', label: 'Build Timeline', desc: 'Reconstruct events from browser history, app logs, and location data.', route: '/timeline' },
                { step: 5, icon: 'description', label: 'Generate Report', desc: 'Export a court-ready forensic report with chain-of-custody documentation.', route: '/reports' },
              ].map(({ step, icon, label, desc, route }, i, arr) => (
                <React.Fragment key={step}>
                  <div
                    onClick={() => navigate(route)}
                    className="flex flex-col items-center text-center gap-2 min-w-[140px] cursor-pointer group"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <span className="material-symbols-outlined text-primary text-[20px]">{icon}</span>
                    </div>
                    <div className="w-5 h-5 rounded-full bg-primary text-on-primary text-[10px] font-bold flex items-center justify-center -mt-1">
                      {step}
                    </div>
                    <div className="text-xs font-semibold text-on-surface">{label}</div>
                    <div className="text-[10px] text-on-surface-variant leading-relaxed">{desc}</div>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="flex items-center mt-5 shrink-0 text-outline">
                      <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default InvestigationHub;
