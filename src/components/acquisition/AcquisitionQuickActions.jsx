import React from 'react';

const QuickActionBtn = ({ icon, label, primary = false, error = false, onClick, disabled = false }) => {
  let btnClass = "flex items-center gap-2 p-2 rounded-lg border text-xs font-medium transition-colors w-full justify-start ";
  
  if (disabled) {
    btnClass += "opacity-50 cursor-not-allowed bg-surface-variant text-on-surface-variant border-outline-variant";
  } else if (primary) {
    btnClass += "bg-primary text-on-primary border-primary hover:bg-primary/90";
  } else if (error) {
    btnClass += "bg-error/10 text-error border-error/20 hover:bg-error/20";
  } else {
    btnClass += "bg-surface border-outline-variant text-on-surface hover:bg-surface-variant hover:border-outline";
  }

  return (
    <button className={btnClass} onClick={onClick} disabled={disabled}>
      <span className="material-symbols-outlined text-[18px]">{icon}</span>
      {label}
    </button>
  );
};

const AcquisitionQuickActions = ({ onStart, isRunning }) => {
  return (
    <div className="flex flex-col shrink-0 p-4 space-y-4">
      <h3 className="font-headline-sm text-sm font-semibold text-on-surface">Quick Actions</h3>
      
      <div className="space-y-2">
        <QuickActionBtn icon="usb" label="Detect Devices" />
        <QuickActionBtn icon="refresh" label="Refresh Status" />
      </div>

      <hr className="border-outline-variant/50" />

      <div className="space-y-2">
        <QuickActionBtn 
          icon="play_arrow" 
          label={isRunning ? "Acquisition Running..." : "Start Acquisition"} 
          primary 
          onClick={onStart}
          disabled={isRunning}
        />
        <QuickActionBtn icon="stop" label="Stop Acquisition" error disabled={!isRunning} />
      </div>

      <hr className="border-outline-variant/50" />

      <div className="space-y-2">
        <QuickActionBtn icon="fingerprint" label="Verify Hash" />
        <QuickActionBtn icon="upload_file" label="Export Evidence" />
        <QuickActionBtn icon="folder_open" label="Open Evidence Folder" />
      </div>
    </div>
  );
};

export default AcquisitionQuickActions;
