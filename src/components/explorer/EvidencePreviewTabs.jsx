import React, { useState } from 'react';
import HexViewer from './HexViewer';
import EvidenceTimeline from './EvidenceTimeline';
import { hexData, evidenceTimelineData } from '../../data/evidenceData';

const EvidencePreviewTabs = ({ file }) => {
  const [activeTab, setActiveTab] = useState('Preview');
  
  const tabs = ['Preview', 'Hex Viewer', 'Metadata', 'Timeline'];

  if (!file) {
    return (
      <div className="h-64 border-t border-outline-variant bg-surface-container-low flex items-center justify-center text-outline">
        Select a file to preview
      </div>
    );
  }

  return (
    <div className="h-64 border-t border-outline-variant bg-surface flex flex-col shrink-0">
      {/* Tab Header */}
      <div className="flex border-b border-outline-variant bg-surface-container-lowest overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors border-b-2 ${
              activeTab === tab 
                ? 'border-primary text-primary bg-primary/5' 
                : 'border-transparent text-on-surface-variant hover:bg-surface-variant'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      
      {/* Tab Content */}
      <div className="flex-1 p-3 overflow-hidden bg-surface-container-low relative">
        {activeTab === 'Preview' && (
          <div className="h-full flex items-center justify-center border border-dashed border-outline-variant rounded bg-surface">
            <div className="text-center text-outline">
              <span className="material-symbols-outlined text-4xl mb-2 text-primary/50">image</span>
              <p className="text-xs">Previewing: {file.name}</p>
            </div>
          </div>
        )}

        {activeTab === 'Hex Viewer' && (
          <HexViewer hexData={hexData} />
        )}

        {activeTab === 'Metadata' && (
          <div className="h-full overflow-y-auto bg-surface rounded border border-outline-variant/50 p-4">
            <h4 className="font-semibold text-xs text-on-surface mb-3 border-b border-outline-variant pb-1">Raw Metadata Extractions</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[10px]">
              <div className="flex justify-between border-b border-outline-variant/30 py-1">
                <span className="text-outline">MIME Type:</span>
                <span className="font-mono text-on-surface">{file.mime}</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant/30 py-1">
                <span className="text-outline">Magic Bytes:</span>
                <span className="font-mono text-on-surface">{file.magic}</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant/30 py-1">
                <span className="text-outline">Owner:</span>
                <span className="font-mono text-on-surface">{file.owner}</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant/30 py-1">
                <span className="text-outline">Permissions:</span>
                <span className="font-mono text-on-surface">{file.permissions}</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant/30 py-1">
                <span className="text-outline">GPS Location:</span>
                <span className="font-mono text-secondary">{file.gps}</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant/30 py-1">
                <span className="text-outline">Extension:</span>
                <span className="font-mono text-on-surface">{file.ext || 'None'}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Timeline' && (
          <EvidenceTimeline timelineData={evidenceTimelineData} />
        )}
      </div>
    </div>
  );
};

export default EvidencePreviewTabs;
