import React from 'react';
import { mediaStatusData } from '../../data/mediaData';

const MediaStatusBar = () => {
  return (
    <footer className="h-8 border-t border-outline-variant bg-[#121212] flex items-center justify-between px-3 shrink-0 text-[10px] text-outline font-mono z-20">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 border-r border-outline-variant/30 pr-4">
          <span className="material-symbols-outlined text-[14px] text-primary">image</span>
          <span>{mediaStatusData.imagesLoaded} Images</span>
        </div>
        <div className="flex items-center gap-1.5 border-r border-outline-variant/30 pr-4 text-secondary">
          <span className="material-symbols-outlined text-[14px]">movie</span>
          <span>{mediaStatusData.videosLoaded} Videos</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-secondary"><span className="text-outline">Recovered:</span> {mediaStatusData.recoveredFiles}</span>
          <span className="text-tertiary"><span className="text-outline">GPS:</span> {mediaStatusData.gpsRecords}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 border-l border-outline-variant/30 pl-4">
          <span className="material-symbols-outlined text-[14px] text-tertiary">fingerprint</span>
          <span>{mediaStatusData.hashEngine}</span>
        </div>
        <div className="flex items-center gap-1.5 border-l border-outline-variant/30 pl-4">
          <span className="material-symbols-outlined text-[14px] text-secondary">grid_view</span>
          <span>{mediaStatusData.thumbCache}</span>
        </div>
        <div className="flex items-center gap-1.5 border-l border-outline-variant/30 pl-4">
          <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>
          <span>Index: {mediaStatusData.mediaIndex}</span>
        </div>
      </div>
    </footer>
  );
};

export default MediaStatusBar;
