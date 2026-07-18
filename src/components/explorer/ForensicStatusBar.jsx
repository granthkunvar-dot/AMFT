import React from 'react';
import { statusData } from '../../data/evidenceData';

const ForensicStatusBar = () => {
  return (
    <footer className="h-8 border-t border-outline-variant bg-[#121212] flex items-center justify-between px-3 shrink-0 text-[10px] text-outline font-mono z-20">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 border-r border-outline-variant/30 pr-4">
          <span className="material-symbols-outlined text-[14px] text-primary">data_usage</span>
          <span>{statusData.storageUsage}</span>
        </div>
        <div className="flex items-center gap-1.5 border-r border-outline-variant/30 pr-4 text-on-surface-variant truncate max-w-sm">
          <span className="material-symbols-outlined text-[14px]">folder</span>
          <span title={statusData.currentPath}>{statusData.currentPath}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-secondary">{statusData.evidenceLoaded}</span>
          <span className="mx-1">•</span>
          <span>{statusData.selectedFiles} Selected</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 border-l border-outline-variant/30 pl-4">
          <span className="material-symbols-outlined text-[14px] text-tertiary">schema</span>
          <span>Index: {statusData.liveIndex}</span>
        </div>
        <div className="flex items-center gap-1.5 border-l border-outline-variant/30 pl-4">
          <span className="material-symbols-outlined text-[14px] text-secondary">fingerprint</span>
          <span>Hash: {statusData.hashEngine}</span>
        </div>
        <div className="flex items-center gap-1.5 border-l border-outline-variant/30 pl-4">
          <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>
          <span>DB {statusData.dbStatus}</span>
        </div>
      </div>
    </footer>
  );
};

export default ForensicStatusBar;
