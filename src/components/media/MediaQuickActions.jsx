import React from 'react';
import { useNotification } from '../../context/NotificationContext';

const MediaQuickActions = () => {
  const { showNotification } = useNotification();

  return (
    <div className="flex flex-col shrink-0 p-4 space-y-4 border-t border-outline-variant bg-surface-container-lowest">
      <h3 className="font-headline-sm text-sm font-semibold text-on-surface">Media Actions</h3>
      
      <div className="grid grid-cols-2 gap-2">
        <button 
          onClick={() => showNotification("Media export initiated for this case", "success")}
          className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-primary">upload_file</span>
          <span className="text-[10px] font-medium">Export</span>
        </button>
        <button 
          onClick={() => showNotification("Initiating AI object detection and facial scan...", "info")}
          className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-tertiary">smart_toy</span>
          <span className="text-[10px] font-medium">AI Scan</span>
        </button>
        <button 
          onClick={() => showNotification("Plotting coordinates of GPS-enabled media files...", "info")}
          className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-secondary">location_on</span>
          <span className="text-[10px] font-medium">Map View</span>
        </button>
        <button 
          onClick={() => showNotification("Carving deleted photos and video fragments...", "warning")}
          className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-error">recycling</span>
          <span className="text-[10px] font-medium">Recover</span>
        </button>
      </div>

      <button 
        onClick={() => showNotification("EXIF metadata summary added to report context", "success")}
        className="w-full flex items-center justify-center gap-2 p-2 rounded-lg border border-primary bg-primary text-on-primary hover:bg-primary/90 transition-colors font-medium text-xs"
      >
        <span className="material-symbols-outlined text-[16px]">description</span>
        EXIF Report
      </button>
    </div>
  );
};

export default MediaQuickActions;
