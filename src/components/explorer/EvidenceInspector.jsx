import React from 'react';
import DetailRow from '../shared/DetailRow';

const EvidenceInspector = ({ file }) => {
  if (!file) {
    return (
      <div className="flex flex-col items-center justify-center text-outline p-6 text-center flex-1">
        <span className="material-symbols-outlined text-4xl mb-2">find_in_page</span>
        <p>Select an evidence item to view intelligence details.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col shrink-0 overflow-y-auto flex-1 text-xs">
      {/* Header section */}
      <div className="p-4 border-b border-outline-variant bg-surface flex flex-col items-center text-center relative shrink-0">
        <div className="w-16 h-16 bg-surface-variant rounded flex items-center justify-center mb-2 shadow-sm border border-outline-variant">
          <span className="material-symbols-outlined text-3xl text-primary">
            {file.type === 'Image' ? 'image' : file.type === 'Database' ? 'database' : 'description'}
          </span>
        </div>
        <h2 className="text-sm font-bold text-on-surface break-all">{file.name}</h2>
        <p className="text-[10px] text-on-surface-variant mt-1">{file.size} • {file.type}</p>
        
        <div className="mt-2 flex gap-1 flex-wrap justify-center">
          {file.tags.map(tag => (
            <span key={tag} className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-surface-variant text-on-surface-variant border border-outline-variant">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Hashes */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2 flex items-center justify-between">
            Cryptographic Hashes
            <span className="material-symbols-outlined text-[12px] text-secondary cursor-pointer" title="Verify Hashes">verified</span>
          </h3>
          <DetailRow label="SHA-256" value={file.sha256} icon="fingerprint" valueClass="font-mono text-[9px]" />
          <DetailRow label="MD5" value={file.md5} icon="fingerprint" valueClass="font-mono text-[9px]" />
          <DetailRow label="SHA-1" value={file.sha1} icon="fingerprint" valueClass="font-mono text-[9px]" />
        </div>

        {/* Timestamps */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Timestamps (UTC)</h3>
          <DetailRow label="Created" value={file.created} icon="calendar_add_on" valueClass="font-mono" />
          <DetailRow label="Modified" value={file.modified} icon="edit_calendar" valueClass="font-mono" />
          <DetailRow label="Accessed" value={file.accessed} icon="event_available" valueClass="font-mono" />
        </div>

        {/* System & Integrity */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Status & Integrity</h3>
          <DetailRow label="Verification" value={file.status} icon="policy" valueClass={file.status === 'Verified' ? 'text-secondary' : 'text-error'} />
          <DetailRow label="Deleted" value={file.deleted ? 'Yes' : 'No'} icon="delete" valueClass={file.deleted ? 'text-error' : 'text-on-surface'} />
          <DetailRow label="Recovered" value={file.recovered ? 'Yes' : 'No'} icon="recycling" valueClass={file.recovered ? 'text-secondary' : 'text-on-surface'} />
          <DetailRow label="Encrypted" value={file.encrypted ? 'Yes' : 'No'} icon="enhanced_encryption" valueClass={file.encrypted ? 'text-error' : 'text-on-surface'} />
          <DetailRow label="Hidden" value={file.hidden ? 'Yes' : 'No'} icon="visibility_off" />
        </div>
        
        {/* Analyst Notes */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Analyst Notes</h3>
          <div className="bg-surface-variant/30 rounded border border-outline-variant p-2 text-[10px] text-on-surface-variant italic">
            "{file.notes}"
          </div>
        </div>
      </div>
    </div>
  );
};

export default EvidenceInspector;
