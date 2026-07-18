import React from 'react';

function formatBytes(bytes, decimals = 2) {
    if (!+bytes) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

function formatTime(seconds) {
    if (!seconds || seconds < 0) return 'Calculating...';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return [
      h > 0 ? `${h}h` : null,
      m > 0 ? `${m}m` : null,
      `${s}s`
    ].filter(Boolean).join(' ');
}

const LiveAcquisitionStatus = ({ data, deviceName = "Unknown Device" }) => {
  if (!data) return null;

  // Handle both dummy format and real ADB format
  const isReal = data.job_id !== undefined;

  const progress = isReal ? data.progress_percent : data.progress;
  const currentFile = isReal ? data.current_file : data.currentFile;
  const transferred = isReal ? formatBytes(data.transferred_bytes) : `${(data.transferredMB / 1024).toFixed(2)} GB`;
  const speed = isReal ? `${formatBytes(data.speed_bps)}/s` : data.speed;
  const eta = isReal ? formatTime(data.eta_seconds) : data.eta;
  const isRunning = isReal ? (data.status === 'running' || data.status === 'starting') : true;

  return (
    <div className="bg-surface rounded-lg border border-primary/30 p-4 mb-3 soft-shadow relative overflow-hidden">
      {/* Progress background glow */}
      <div 
        className="absolute inset-0 bg-primary/5 transition-all duration-1000 ease-linear"
        style={{ width: `${progress}%` }}
      />
      
      <div className="relative z-10 flex flex-col md:flex-row gap-4 items-center">
        {/* Status Icon */}
        <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
          <span className={`material-symbols-outlined text-primary text-2xl ${isRunning ? 'animate-pulse' : ''}`}>
            {data.status === 'completed' ? 'check_circle' : 'downloading'}
          </span>
        </div>
        
        {/* Info & Progress */}
        <div className="flex-1 w-full min-w-0">
          <div className="flex justify-between items-end mb-1">
            <div className="truncate pr-4">
              <h3 className="font-semibold text-sm text-on-surface truncate">
                Logical Pull <span className="text-outline mx-1">•</span> {deviceName}
              </h3>
              <p className="text-[10px] text-on-surface-variant font-mono truncate max-w-md mt-0.5" title={currentFile}>
                {currentFile || (data.status === 'completed' ? 'Acquisition Finished' : 'Preparing...')}
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="font-bold text-lg text-primary">{progress}%</div>
              <div className="text-[10px] text-on-surface-variant font-mono">
                {speed} <span className="mx-1">•</span> ETA {eta}
              </div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="h-1.5 bg-surface-variant rounded-full overflow-hidden mt-2">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-1000 ease-linear relative"
              style={{ width: `${progress}%` }}
            >
              {isRunning && (
                <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]" 
                     style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)' }} />
              )}
            </div>
          </div>
          
          <div className="flex justify-between mt-1 text-[9px] text-outline">
            <span>{transferred} transferred</span>
            {isReal && <span>{data.files_copied} / {data.total_files} Files</span>}
            <span>Hash: Real-time SHA-256</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveAcquisitionStatus;
