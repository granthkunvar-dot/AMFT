import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useInvestigation } from '../../context/InvestigationContext';

const OverviewRow = ({ label, value, valueClass = '' }) => (
  <div className="flex items-center justify-between py-2 border-b border-outline-variant/50 last:border-0">
    <span className="text-xs text-on-surface-variant">{label}</span>
    <span className={`text-xs font-semibold text-on-surface font-mono ${valueClass}`}>{value}</span>
  </div>
);

const CaseOverviewPanel = () => {
  const navigate = useNavigate();
  const { activeCase, investigationState, evidenceStats } = useInvestigation();

  const stateLabels = {
    WAITING_FOR_EVIDENCE: { label: 'Waiting for Evidence', color: 'text-[#F59E0B]' },
    ACQUIRING:            { label: 'Acquiring Evidence',   color: 'text-primary'     },
    PROCESSING:           { label: 'Processing Evidence',  color: 'text-[#8B5CF6]'   },
    READY:                { label: 'Ready for Analysis',   color: 'text-secondary'   },
    FAILED:               { label: 'Acquisition Failed',   color: 'text-error'       },
  };
  const stateInfo = stateLabels[investigationState] || stateLabels.WAITING_FOR_EVIDENCE;

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8">
      {/* Hero */}
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
            <span className="material-symbols-outlined text-primary text-4xl">folder_open</span>
          </div>
          <h2 className="text-xl font-bold text-on-surface mb-1">No Evidence Available</h2>
          <p className="text-sm text-on-surface-variant">
            No forensic evidence has been processed for this investigation.
            <br />
            Acquire or import evidence to unlock the analysis dashboard.
          </p>
        </div>

        {/* Case Summary Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 mb-6">
          <div className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Case Overview
          </div>
          <OverviewRow label="Case Name" value={activeCase?.name || '—'} />
          <OverviewRow label="Case ID" value={activeCase?.id || '—'} />
          <OverviewRow label="Status" value={activeCase?.status || '—'} />
          <OverviewRow label="Investigator" value={activeCase?.investigator || 'J. Doe'} />
          <OverviewRow label="Device" value={activeCase?.device || 'Not Connected'} />
          <OverviewRow label="Evidence Count" value="0" valueClass="text-on-surface-variant" />
          <OverviewRow label="Browser Records" value="0" valueClass="text-on-surface-variant" />
          <OverviewRow label="Media Files" value="0" valueClass="text-on-surface-variant" />
          <OverviewRow label="Timeline Events" value="0" valueClass="text-on-surface-variant" />
          <OverviewRow label="Reports" value="None" valueClass="text-on-surface-variant" />
          <OverviewRow label="Hashes Verified" value="0" valueClass="text-on-surface-variant" />
          <div className="flex items-center justify-between py-2">
            <span className="text-xs text-on-surface-variant">Processing Status</span>
            <span className={`text-xs font-semibold ${stateInfo.color}`}>{stateInfo.label}</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => navigate('/acquisition')}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">phonelink_setup</span>
            Connect Device
          </button>
          <button
            onClick={() => navigate('/acquisition')}
            className="flex items-center gap-2 px-5 py-2.5 border border-outline-variant bg-surface rounded-xl text-sm font-semibold hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">upload_file</span>
            Import Evidence
          </button>
          <button
            onClick={() => navigate('/hub')}
            className="flex items-center gap-2 px-5 py-2.5 border border-outline-variant bg-surface rounded-xl text-sm font-semibold hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">home</span>
            Return to Hub
          </button>
        </div>
      </div>
    </div>
  );
};

export default CaseOverviewPanel;
