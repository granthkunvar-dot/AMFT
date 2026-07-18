import React, { useState, useEffect, useCallback } from 'react';
import Layout from '../components/layout/Layout';
import KPICard from '../components/shared/KPICard';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { auditKpiData, auditLogsData as localLogs, auditModules, auditSeverities, auditByModuleData } from '../data/auditData';
import { useNotification } from '../context/NotificationContext';
import { auditApi } from '../api/auditApi';

const statusConfig = {
  success: { color: 'text-secondary', bg: 'bg-secondary/10' },
  failed: { color: 'text-error', bg: 'bg-error/10' },
  warning: { color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10' },
};

const severityBadgeConfig = {
  low: 'bg-secondary/10 text-secondary',
  medium: 'bg-primary/10 text-primary',
  high: 'bg-[#F59E0B]/10 text-[#F59E0B]',
  critical: 'bg-error/10 text-error',
};

const AuditLogs = () => {
  const { showNotification } = useNotification();
  const [moduleFilter, setModuleFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLogs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await auditApi.getLogs();
      const mapped = (res.logs || []).map(log => ({
        ...log,
        caseId: log.caseId || log.case_id || 'N/A',
        ipAddress: log.ipAddress || log.ip_address || '127.0.0.1'
      }));
      setLogs(mapped);
    } catch (err) {
      console.warn("FastAPI audit fetch failed, using local/cached logs", err);
      // Fallback to local logs
      const mappedLocal = localLogs.map(log => ({
        ...log,
        caseId: log.caseId || 'N/A',
        ipAddress: log.ipAddress || '127.0.0.1'
      }));
      setLogs(mappedLocal);
      setError('Running in offline mode: displaying local/cached audit logs.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const filtered = logs.filter((log) => {
    if (moduleFilter !== 'All' && log.module !== moduleFilter) return false;
    if (severityFilter !== 'All' && log.severity !== severityFilter) return false;
    if (search && !log.action.toLowerCase().includes(search.toLowerCase()) && !log.user.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <Layout>
      <div className="fixed inset-0 pointer-events-none pattern-bg z-0" />
      <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full">
        <header className="px-4 py-3 border-b border-outline-variant bg-surface-container-lowest shadow-sm flex-none z-20">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-headline-sm text-[10px] text-primary tracking-wider uppercase font-bold">FORENSIC LAB WORKSPACE</h2>
              <h1 className="font-display-lg text-lg font-bold text-on-surface">Audit Logs</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                Immutable forensic audit trail. All actions are hashed and cannot be modified.
              </p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => showNotification("Immutable audit logs exported to CSV", "success")}
                className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs hover:bg-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined text-outline text-[16px]">download</span>
                <span className="font-medium text-on-surface">Export CSV</span>
              </button>
              <div className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs">
                <span className="material-symbols-outlined text-outline text-[16px]">folder_special</span>
                <span className="font-medium text-on-surface">Case: ALL</span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col overflow-hidden min-h-0 p-3 pb-0 z-10">
          {error && (
            <div className="mb-3 bg-error/5 border border-error/25 rounded-xl p-3 flex items-center justify-between gap-3 text-xs text-error shrink-0">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">cloud_off</span>
                <span>{error}</span>
              </div>
              <button onClick={fetchLogs} className="px-2.5 py-1 bg-error text-on-error rounded-lg font-semibold hover:opacity-90">
                Retry
              </button>
            </div>
          )}
          {/* KPIs */}
          <div className="grid grid-cols-4 gap-3 mb-3 shrink-0">
            {auditKpiData.map((item) => <KPICard key={item.id} {...item} />)}
          </div>

          <div className="flex flex-1 overflow-hidden min-h-0 gap-3 pb-3">
            {/* Main log table */}
            <div className="flex-1 flex flex-col border border-outline-variant rounded-lg bg-surface overflow-hidden min-w-0">
              {/* Filter bar */}
              <div className="flex items-center gap-2 p-3 border-b border-outline-variant bg-surface-container-lowest shrink-0">
                <span className="material-symbols-outlined text-outline text-[16px]">search</span>
                <input value={search} onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by action or user..."
                  className="flex-1 bg-transparent text-xs text-on-surface placeholder-on-surface-variant outline-none" />
                <select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)}
                  className="bg-surface border border-outline-variant rounded-lg px-2 py-1.5 text-xs text-on-surface outline-none">
                  {auditModules.map((m) => <option key={m}>{m}</option>)}
                </select>
                <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}
                  className="bg-surface border border-outline-variant rounded-lg px-2 py-1.5 text-xs text-on-surface outline-none">
                  {auditSeverities.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              {/* Table */}
              <div className="flex-1 overflow-y-auto">
                <table className="w-full text-xs">
                  <thead className="sticky top-0 bg-surface-container-lowest border-b border-outline-variant z-10">
                    <tr>
                      {['Timestamp', 'User', 'Action', 'Module', 'Case', 'IP', 'Status', 'Hash', 'Severity'].map((h) => (
                        <th key={h} className="text-left px-3 py-2 font-semibold text-on-surface-variant whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((log) => {
                      const sc = statusConfig[log.status] || statusConfig.success;
                      const sevClass = severityBadgeConfig[log.severity] || 'bg-surface text-on-surface-variant';
                      return (
                        <tr key={log.id} className="border-b border-outline-variant/40 hover:bg-surface-variant/50">
                          <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant whitespace-nowrap">
                            {new Date(log.timestamp).toLocaleTimeString()}
                          </td>
                          <td className="px-3 py-2 font-medium">{log.user}</td>
                          <td className="px-3 py-2 font-mono text-[10px]">{log.action}</td>
                          <td className="px-3 py-2 text-on-surface-variant">{log.module}</td>
                          <td className="px-3 py-2 text-on-surface-variant">{log.caseId}</td>
                          <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant">{log.ipAddress}</td>
                          <td className="px-3 py-2">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-semibold ${sc.color} ${sc.bg}`}>
                              {log.status.toUpperCase()}
                            </span>
                          </td>
                          <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant">{log.hash}</td>
                          <td className="px-3 py-2">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-semibold ${sevClass}`}>
                              {log.severity.toUpperCase()}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: charts */}
            <div className="w-64 flex flex-col gap-3 shrink-0">
              <div className="border border-outline-variant rounded-lg bg-surface p-3 flex-1">
                <div className="text-xs font-semibold text-on-surface mb-3">Actions by Module</div>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={auditByModuleData} layout="vertical">
                    <XAxis type="number" tick={{ fontSize: 9 }} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 8 }} width={90} />
                    <Tooltip contentStyle={{ fontSize: 10 }} />
                    <Bar dataKey="value" radius={[0, 2, 2, 0]}>
                      {auditByModuleData.map((entry, idx) => (
                        <rect key={idx} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default AuditLogs;
