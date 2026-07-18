import React from 'react';
import DetailRow from '../shared/DetailRow';

const BrowserInspector = ({ record }) => {
  if (!record) {
    return (
      <div className="flex flex-col items-center justify-center text-outline p-6 text-center flex-1">
        <span className="material-symbols-outlined text-4xl mb-2">find_in_page</span>
        <p>Select a browser record to view intelligence details.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col shrink-0 overflow-y-auto flex-1 text-xs">
      {/* Header section */}
      <div className="p-4 border-b border-outline-variant bg-surface flex flex-col relative shrink-0">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-surface-variant rounded flex items-center justify-center shadow-sm border border-outline-variant shrink-0">
            <span className="material-symbols-outlined text-[20px] text-primary">public</span>
          </div>
          <div>
            <h2 className="text-sm font-bold text-on-surface break-words leading-tight">{record.title}</h2>
            <p className="text-[10px] text-on-surface-variant mt-1 font-mono">{record.domain}</p>
          </div>
        </div>
        
        <div className="mt-3 flex gap-1 flex-wrap">
          {record.deleted && (
             <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-error/10 text-error border border-error/20">
               Deleted
             </span>
          )}
          {record.recovered && (
             <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-secondary/10 text-secondary border border-secondary/20">
               Recovered
             </span>
          )}
          <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-surface-variant text-on-surface-variant border border-outline-variant">
            {record.transition}
          </span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* URL Details */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Resource Locator</h3>
          <div className="bg-surface-variant/30 rounded border border-outline-variant p-2 text-[10px] text-on-surface-variant font-mono break-all">
            {record.url}
          </div>
        </div>

        {/* Timestamps */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Activity Context</h3>
          <DetailRow label="Visit Time" value={record.timestamp} icon="schedule" valueClass="font-mono text-[10px]" />
          <DetailRow label="Visit Count" value={record.visitCount} icon="tag" valueClass="font-mono text-[10px]" />
          <DetailRow label="Source" value={record.source} icon="travel_explore" />
          <DetailRow label="Profile" value={record.profile} icon="account_circle" />
        </div>

        {/* Database Forensics */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Forensic Integrity</h3>
          <DetailRow label="SQLite ID" value={record.sqliteId} icon="database" valueClass="font-mono text-[10px]" />
          <DetailRow label="Source DB" value={record.dbSource} icon="folder_zip" />
          <DetailRow label="SHA-256" value={record.sha256} icon="fingerprint" valueClass="font-mono text-[9px] max-w-[120px] truncate" />
        </div>
        
        {/* Chain of Custody */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Chain of Custody</h3>
          <div className="bg-surface-variant/30 rounded border border-outline-variant p-2 text-[10px] text-on-surface-variant italic">
            "{record.chainOfCustody}"
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowserInspector;
