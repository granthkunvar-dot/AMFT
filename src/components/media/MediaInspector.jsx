import React from 'react';
import DetailRow from '../shared/DetailRow';

const MediaInspector = ({ item }) => {
  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center text-outline p-6 text-center flex-1">
        <span className="material-symbols-outlined text-4xl mb-2">find_in_page</span>
        <p>Select a media item to view intelligence details.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col shrink-0 overflow-y-auto flex-1 text-xs">
      {/* Header section */}
      <div className="p-4 border-b border-outline-variant bg-surface flex flex-col relative shrink-0">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-surface-variant rounded flex items-center justify-center shadow-sm border border-outline-variant shrink-0">
            <span className="material-symbols-outlined text-[20px] text-primary">
              {item.type === 'Video' ? 'movie' : 'image'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-bold text-on-surface truncate leading-tight" title={item.name}>{item.name}</h2>
            <p className="text-[10px] text-on-surface-variant mt-1 font-mono">{item.size} • {item.resolution}</p>
          </div>
        </div>
        
        <div className="mt-3 flex gap-1 flex-wrap">
          {item.deleted && (
             <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-error/10 text-error border border-error/20">
               Deleted
             </span>
          )}
          {item.recovered && (
             <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-secondary/10 text-secondary border border-secondary/20">
               Recovered
             </span>
          )}
          {item.gpsTagged && (
             <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-tertiary/10 text-tertiary border border-tertiary/20">
               GPS Data
             </span>
          )}
          <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-surface-variant text-on-surface-variant border border-outline-variant">
            {item.type}
          </span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Core Metadata */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Core Metadata</h3>
          <DetailRow label="Created" value={item.created} icon="calendar_add_on" valueClass="font-mono text-[10px]" />
          <DetailRow label="Modified" value={item.modified} icon="edit_calendar" valueClass="font-mono text-[10px]" />
          <DetailRow label="Device" value={item.device} icon="smartphone" />
          <DetailRow label="App Source" value={item.application} icon="apps" />
        </div>

        {/* Hashes */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Cryptographic Hashes</h3>
          <DetailRow label="MD5" value={item.md5} icon="fingerprint" valueClass="font-mono text-[9px] max-w-[120px] truncate" />
          <DetailRow label="SHA-256" value={item.sha256} icon="fingerprint" valueClass="font-mono text-[9px] max-w-[120px] truncate" />
          <DetailRow label="Integrity" value={item.integrity} icon="verified" valueClass={item.integrity === 'Verified' ? 'text-secondary' : 'text-error'} />
        </div>
        
        {/* Chain of Custody */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Chain of Custody</h3>
          <div className="bg-surface-variant/30 rounded border border-outline-variant p-2 text-[10px] text-on-surface-variant italic">
            "{item.chainOfCustody}"
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaInspector;
