import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import RecoveryKPIs from '../components/recovery/RecoveryKPIs';
import RecoveryLeftPane from '../components/recovery/RecoveryLeftPane';
import RecoveryTable from '../components/recovery/RecoveryTable';
import { recoveryKpiData, supportedSignatures as initialSignatures, recoveredFilesData } from '../data/recoveryData';
import { useNotification } from '../context/NotificationContext';

import { useNavigate } from 'react-router-dom';
import { useInvestigation } from '../context/InvestigationContext';

const RecoveryEngine = () => {
  const navigate = useNavigate();
  const { evidenceStats } = useInvestigation();
  const { showNotification } = useNotification();
  const [signatures, setSignatures] = useState(initialSignatures);
  const [selectedFileId, setSelectedFileId] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  if (evidenceStats.evidenceCount === 0) {
    return (
      <Layout>
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-30"></div>
        <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full items-center justify-center p-8">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-primary text-4xl">settings_backup_restore</span>
            </div>
            <h2 className="text-lg font-bold text-on-surface mb-2">No recoverable sources loaded.</h2>
            <p className="text-xs text-on-surface-variant mb-6">
              File signature carving requires a loaded physical partition image or unallocated space stream to scan. Connect a device or import an evidence source.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => navigate('/acquisition')}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-primary text-on-primary rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity shadow-sm"
              >
                <span className="material-symbols-outlined text-[16px]">phonelink_setup</span>
                Run Acquisition
              </button>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  const selectedFile = recoveredFilesData.find((f) => f.id === selectedFileId) || null;

  const handleToggleSignature = (id) => {
    setSignatures((prev) => prev.map((s) => s.id === id ? { ...s, selected: !s.selected } : s));
  };

  const handleStartCarving = () => {
    setIsRunning(true);
    setProgress(0);
    showNotification("Initiating file signature carving process...", "info");
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) { 
          clearInterval(interval); 
          setIsRunning(false); 
          showNotification("File carving complete! 402 files successfully recovered.", "success");
          return 100; 
        }
        return prev + 2;
      });
    }, 100);
  };

  return (
    <Layout>
      <div className="fixed inset-0 pointer-events-none pattern-bg z-0" />
      <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full">
        <header className="px-4 py-3 border-b border-outline-variant bg-surface-container-lowest shadow-sm flex-none z-20">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-headline-sm text-[10px] text-primary tracking-wider uppercase font-bold">FORENSIC LAB WORKSPACE</h2>
              <h1 className="font-display-lg text-lg font-bold text-on-surface">Recovery Engine</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                File carving, SQLite WAL recovery, and freelist analysis for deleted artifact reconstruction.
              </p>
            </div>
            <div className="flex gap-2 items-center">
              {isRunning && (
                <div className="flex items-center gap-2 text-xs text-primary">
                  <span className="animate-spin material-symbols-outlined text-[14px]">progress_activity</span>
                  Carving... {progress}%
                </div>
              )}
              <div className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs">
                <span className="material-symbols-outlined text-outline text-[16px]">folder_special</span>
                <span className="font-medium text-on-surface">Case: 2023-AF-0912</span>
              </div>
            </div>
          </div>
        </header>

        {/* Progress Bar */}
        {isRunning && (
          <div className="h-1 bg-surface-variant shrink-0">
            <div className="h-full bg-primary transition-all duration-100 relative" style={{ width: `${progress}%` }}>
              <div className="absolute inset-0 animate-pulse bg-white/20" />
            </div>
          </div>
        )}

        <div className="flex-1 flex flex-col overflow-hidden min-h-0 p-3 pb-0 z-10">
          <RecoveryKPIs data={recoveryKpiData} />
          <div className="flex flex-1 overflow-hidden min-h-0 border border-outline-variant rounded-t-lg shadow-sm">
            <RecoveryLeftPane
              signatures={signatures}
              onToggle={handleToggleSignature}
              onStartCarving={handleStartCarving}
            />
            <RecoveryTable
              files={recoveredFilesData}
              selectedId={selectedFileId}
              onSelect={setSelectedFileId}
            />
            {/* Right pane: File detail inspector */}
            <div className="w-64 border-l border-outline-variant bg-surface-container-lowest flex flex-col shrink-0 overflow-y-auto p-3">
              <div className="text-xs font-semibold text-on-surface mb-3">File Inspector</div>
              {selectedFile ? (
                <div className="space-y-2 text-[11px]">
                  {[
                    { label: 'Name', value: selectedFile.name },
                    { label: 'Type', value: selectedFile.type },
                    { label: 'Size', value: `${(selectedFile.size / 1024).toFixed(0)} KB` },
                    { label: 'Offset', value: selectedFile.offset },
                    { label: 'Confidence', value: `${Math.round(selectedFile.confidence * 100)}%` },
                    { label: 'Status', value: selectedFile.status.toUpperCase() },
                    { label: 'Category', value: selectedFile.category },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between py-1.5 border-b border-outline-variant/50">
                      <span className="text-on-surface-variant">{label}</span>
                      <span className="font-medium text-on-surface">{value}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center flex-1 text-on-surface-variant text-xs">
                  <span className="material-symbols-outlined text-2xl mb-2">select_all</span>
                  Select a file to inspect
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="h-6 shrink-0 border-t border-outline-variant bg-surface-container-lowest flex items-center px-4 gap-4">
          <span className="text-[9px] text-on-surface-variant font-mono">RECOVERY ENGINE v1.2</span>
          <span className="text-[9px] text-on-surface-variant">{recoveredFilesData.length} files recovered</span>
        </div>
      </main>
    </Layout>
  );
};

export default RecoveryEngine;
