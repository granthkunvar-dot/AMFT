import React from 'react';

const InvestigationLog = ({ logs = [] }) => {
  return (
    <div>
      <h3 className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1.5">Investigation Log</h3>
      <div className="bg-surface-container-low border border-outline-variant rounded p-1.5 text-[10px] text-on-surface-variant flex flex-col gap-1.5 max-h-32 overflow-y-auto">
        {logs.length === 0 ? (
          <span className="text-outline italic">No log entries logged.</span>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="border-b border-outline-variant/30 pb-1 last:border-0 last:pb-0">
              <div className="flex justify-between font-semibold text-on-surface mb-0.5">
                <span>{log.title}</span>
                <span className="text-[8px] text-outline">{log.time}</span>
              </div>
              <p className="leading-tight text-on-surface-variant/90 mb-0.5">{log.desc}</p>
              <div className="text-[8px] text-primary/80 font-medium">Investigator: {log.investigator}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default InvestigationLog;
