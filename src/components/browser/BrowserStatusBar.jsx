import React from 'react';
import { statusData } from '../../data/browserData';

const BrowserStatusBar = () => {
  return (
    <footer className="h-8 border-t border-outline-variant bg-[#121212] flex items-center justify-between px-3 shrink-0 text-[10px] text-outline font-mono z-20">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 border-r border-outline-variant/30 pr-4">
          <span className="material-symbols-outlined text-[14px] text-primary">public</span>
          <span className="font-semibold text-on-surface">{statusData.selectedBrowser}</span>
        </div>
        <div className="flex items-center gap-1.5 border-r border-outline-variant/30 pr-4 text-secondary">
          <span className="material-symbols-outlined text-[14px]">database</span>
          <span>{statusData.sqliteStatus}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-secondary"><span className="text-outline">Recovered:</span> {statusData.recoveredRecords}</span>
          <span className="text-error"><span className="text-outline">Deleted:</span> {statusData.deletedRecords}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 border-l border-outline-variant/30 pl-4">
          <span className="material-symbols-outlined text-[14px] text-tertiary">fingerprint</span>
          <span>{statusData.hashEngine}</span>
        </div>
        <div className="flex items-center gap-1.5 border-l border-outline-variant/30 pl-4">
          <span className="material-symbols-outlined text-[14px] text-secondary">verified</span>
          <span>{statusData.dbIntegrity}</span>
        </div>
        <div className="flex items-center gap-1.5 border-l border-outline-variant/30 pl-4">
          <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>
          <span>Indexed: {statusData.indexedRecords}</span>
        </div>
      </div>
    </footer>
  );
};

export default BrowserStatusBar;
