import React from 'react';
import { useNotification } from '../../context/NotificationContext';

const ExplorerQuickActions = ({ onVerifyClick }) => {
  const { showNotification } = useNotification();

  return (
    <div className="flex flex-col shrink-0 p-4 space-y-4 border-t border-outline-variant bg-surface-container-lowest">
      <h3 className="font-headline-sm text-sm font-semibold text-on-surface">Analysis Actions</h3>
      
      <div className="grid grid-cols-2 gap-2">
        <button 
          onClick={() => showNotification("Evidence export initiated for the active case", "info")}
          className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-primary">upload_file</span>
          <span className="text-[10px] font-medium">Export</span>
        </button>
        <button onClick={onVerifyClick} className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface">
          <span className="material-symbols-outlined text-[18px] text-secondary">fingerprint</span>
          <span className="text-[10px] font-medium">Verify</span>
        </button>
        <button 
          onClick={() => showNotification("Evidence item bookmarked successfully", "success")}
          className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-tertiary">bookmark</span>
          <span className="text-[10px] font-medium">Bookmark</span>
        </button>
        <button 
          onClick={() => showNotification("Starting deep unallocated space file recovery...", "warning")}
          className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-error">recycling</span>
          <span className="text-[10px] font-medium">Recover</span>
        </button>
      </div>

      <button 
        onClick={() => showNotification("Selected file appended to report compilation", "success")}
        className="w-full flex items-center justify-center gap-2 p-2 rounded-lg border border-primary bg-primary text-on-primary hover:bg-primary/90 transition-colors font-medium text-xs"
      >
        <span className="material-symbols-outlined text-[16px]">summarize</span>
        Add to Report
      </button>
    </div>
  );
};

export default ExplorerQuickActions;
