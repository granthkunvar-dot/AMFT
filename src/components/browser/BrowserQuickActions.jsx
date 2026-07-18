import React from 'react';
import { useNotification } from '../../context/NotificationContext';

const BrowserQuickActions = () => {
  const { showNotification } = useNotification();

  return (
    <div className="flex flex-col shrink-0 p-4 space-y-4 border-t border-outline-variant bg-surface-container-lowest">
      <h3 className="font-headline-sm text-sm font-semibold text-on-surface">Analysis Actions</h3>
      
      <div className="grid grid-cols-2 gap-2">
        <button 
          onClick={() => showNotification("Browser artifacts exported to CSV", "success")}
          className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-primary">upload_file</span>
          <span className="text-[10px] font-medium">Export CSV</span>
        </button>
        <button 
          onClick={() => showNotification("Opening raw History SQLite database view...", "info")}
          className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-secondary">database</span>
          <span className="text-[10px] font-medium">Open SQLite</span>
        </button>
        <button 
          onClick={() => showNotification("Merging browser history into investigation timeline...", "info")}
          className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-tertiary">timeline</span>
          <span className="text-[10px] font-medium">Timeline</span>
        </button>
        <button 
          onClick={() => showNotification("Analyzing deleted URL records from SQLite freelist...", "warning")}
          className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-error">recycling</span>
          <span className="text-[10px] font-medium">Recover</span>
        </button>
      </div>

      <button 
        onClick={() => showNotification("Browser analysis summary added to report context", "success")}
        className="w-full flex items-center justify-center gap-2 p-2 rounded-lg border border-primary bg-primary text-on-primary hover:bg-primary/90 transition-colors font-medium text-xs"
      >
        <span className="material-symbols-outlined text-[16px]">summarize</span>
        Generate Report
      </button>
    </div>
  );
};

export default BrowserQuickActions;
