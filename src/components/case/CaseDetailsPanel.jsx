import React from 'react';
import StatusBadge from './StatusBadge';
import QuickActions from './QuickActions';
import InvestigationLog from './InvestigationLog';

const CaseDetailsPanel = ({ caseItem, onSetActive, activeCaseId }) => {
  if (!caseItem) {
    return (
      <aside className="w-80 p-4 pl-sm border-l border-outline-variant bg-surface/50 shrink-0 select-none">
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-md soft-shadow h-full flex flex-col items-center justify-center text-center text-on-surface-variant">
          <span className="material-symbols-outlined text-4xl text-outline mb-2">folder_open</span>
          <span className="text-sm font-semibold">No Case Selected</span>
          <p className="text-xs text-outline mt-1">Select a case from the workspace table to inspect its full forensic records.</p>
        </div>
      </aside>
    );
  }

  const isHashVerified = caseItem.hashStatus === 'Verified';
  const isCustodyIntact = caseItem.custodyChain === 'Intact';

  return (
    <aside className="w-80 p-4 pl-sm overflow-hidden border-l border-outline-variant bg-surface/50 shrink-0 flex flex-col h-full min-h-0">
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-3 soft-shadow flex-1 flex flex-col min-h-0 overflow-y-auto">
        <div className="space-y-3 flex-1 overflow-y-auto pr-1">
          {/* Header */}
          <div>
            <div className="flex justify-between items-start mb-1 gap-2">
              <h2 className="font-headline-sm text-sm font-bold text-on-surface truncate" title={caseItem.name}>
                {caseItem.name}
              </h2>
              <StatusBadge status={caseItem.status} />
            </div>
            <p className="font-code-sm text-[10px] text-primary leading-none">Case #{caseItem.id}</p>
            {/* Active / Set Active */}
            <div className="mt-2">
              {activeCaseId === caseItem.id ? (
                <div className="flex items-center gap-1.5 text-secondary text-[10px] font-semibold">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  Active Investigation
                </div>
              ) : (
                <button
                  onClick={() => onSetActive && onSetActive(caseItem)}
                  className="w-full flex items-center justify-center gap-1.5 px-2 py-1.5 text-[10px] bg-primary text-on-primary rounded-lg hover:opacity-90 transition-opacity font-semibold"
                >
                  <span className="material-symbols-outlined text-[12px]">play_arrow</span>
                  Set as Active Investigation
                </button>
              )}
            </div>
          </div>
          
          {/* Key-Value Details Grid */}
          <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-[11px] leading-tight">
            <div className="text-on-surface-variant/70">Investigator</div>
            <div className="font-semibold text-on-surface truncate">{caseItem.investigator}</div>
            
            <div className="text-on-surface-variant/70">Device</div>
            <div className="font-semibold text-on-surface flex items-center gap-1 truncate">
              <span className="material-symbols-outlined text-[12px]">{caseItem.deviceIcon}</span> 
              {caseItem.device}
            </div>
            
            <div className="text-on-surface-variant/70">OS Version</div>
            <div className="font-semibold text-on-surface font-code-sm">{caseItem.osVersion}</div>
            
            <div className="text-on-surface-variant/70">Acquisition</div>
            <div className="font-semibold text-on-surface truncate">{caseItem.acquisitionType}</div>
            
            <div className="text-on-surface-variant/70">Evidence Size</div>
            <div className="font-semibold text-on-surface">{caseItem.evidenceSize}</div>

            <div className="text-on-surface-variant/70">SHA-256</div>
            <div className="font-semibold text-on-surface truncate font-code-sm text-[9px]" title={caseItem.sha256}>
              {caseItem.sha256}
            </div>

            <div className="text-on-surface-variant/70">MD5</div>
            <div className="font-semibold text-on-surface truncate font-code-sm text-[9px]" title={caseItem.md5}>
              {caseItem.md5}
            </div>

            <div className="text-on-surface-variant/70">Method</div>
            <div className="font-semibold text-on-surface truncate" title={caseItem.acquisitionMethod}>
              {caseItem.acquisitionMethod}
            </div>

            <div className="text-on-surface-variant/70">Duration</div>
            <div className="font-semibold text-on-surface">{caseItem.acquisitionDuration}</div>

            <div className="text-on-surface-variant/70">Storage Path</div>
            <div className="font-semibold text-on-surface truncate font-code-sm text-[9px]" title={caseItem.storageLocation}>
              {caseItem.storageLocation}
            </div>

            <div className="text-on-surface-variant/70">Last Verified</div>
            <div className="font-semibold text-on-surface">{caseItem.lastIntegrityVerification}</div>
          </div>
          
          <div className="h-px bg-outline-variant/50 w-full"></div>
          
          {/* Forensic Status Checks */}
          <div className="space-y-1">
            <div className="flex items-center justify-between bg-surface-container-low px-2 py-1 rounded border border-outline-variant">
              <span className="text-on-surface-variant flex items-center gap-1 text-[10px]">
                <span className="material-symbols-outlined text-[12px]">verified</span> Hash Verification
              </span>
              <span className={`font-semibold flex items-center gap-1 text-[10px] ${isHashVerified ? 'text-secondary' : 'text-error'}`}>
                <span className="material-symbols-outlined text-[12px]">
                  {isHashVerified ? 'check_circle' : 'cancel'}
                </span>
                {caseItem.hashStatus}
              </span>
            </div>
            <div className="flex items-center justify-between bg-surface-container-low px-2 py-1 rounded border border-outline-variant">
              <span className="text-on-surface-variant flex items-center gap-1 text-[10px]">
                <span className="material-symbols-outlined text-[12px]">link</span> Custody Chain
              </span>
              <span className={`font-semibold flex items-center gap-1 text-[10px] ${isCustodyIntact ? 'text-secondary' : 'text-error'}`}>
                <span className="material-symbols-outlined text-[12px]">
                  {isCustodyIntact ? 'check_circle' : 'report'}
                </span>
                {caseItem.custodyChain}
              </span>
            </div>
          </div>
          
          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-[9px] mb-1">
              <span className="text-on-surface-variant font-semibold">Analysis Progress</span>
              <span className="font-code-sm font-semibold">{caseItem.analysisProgress}%</span>
            </div>
            <div className="w-full bg-surface-variant rounded-full h-1 overflow-hidden">
              <div className="bg-primary h-full rounded-full" style={{ width: `${caseItem.analysisProgress}%` }}></div>
            </div>
          </div>
          
          <div className="h-px bg-outline-variant/50 w-full"></div>
          
          <QuickActions />
        </div>
        
        {/* Notes / Logs Component */}
        <div className="pt-2 shrink-0 border-t border-outline-variant/50 mt-2">
          <InvestigationLog logs={caseItem.investigationLog} />
        </div>
      </div>
    </aside>
  );
};

export default CaseDetailsPanel;
