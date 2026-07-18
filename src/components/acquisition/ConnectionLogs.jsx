import React from 'react';

const ConnectionLogs = ({ logs }) => {
  return (
    <div className="bg-[#1e1e1e] rounded-lg border border-outline-variant/50 flex flex-col h-32 shrink-0">
      <div className="px-3 py-1.5 border-b border-outline-variant/30 bg-[#121212] flex justify-between items-center shrink-0 rounded-t-lg">
        <h3 className="font-code-sm text-[10px] font-semibold text-outline uppercase tracking-wider flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px]">terminal</span> Connection Logs
        </h3>
        <div className="flex gap-2">
          <span className="text-[9px] text-outline cursor-pointer hover:text-on-surface">ADB Logs</span>
          <span className="text-[9px] text-outline cursor-pointer hover:text-on-surface">USB Events</span>
          <span className="text-[9px] text-outline cursor-pointer hover:text-on-surface">Driver Status</span>
        </div>
      </div>
      <div className="overflow-y-auto flex-1 p-2 font-mono text-[10px] text-outline space-y-1">
        {logs.map((log) => {
          let typeColor = 'text-outline';
          if (log.type === 'ADB') typeColor = 'text-primary';
          if (log.type === 'USB') typeColor = 'text-secondary';
          if (log.type === 'DRIVER') typeColor = 'text-tertiary';

          let levelColor = '';
          if (log.level === 'warn') levelColor = 'text-tertiary';
          if (log.level === 'error') levelColor = 'text-error';

          return (
            <div key={log.id} className="flex gap-2">
              <span className="text-outline/50 shrink-0">[{log.time}]</span>
              <span className={`shrink-0 w-12 ${typeColor}`}>{log.type}</span>
              <span className={`break-all ${levelColor}`}>{log.message}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ConnectionLogs;
