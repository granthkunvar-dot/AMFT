import React from 'react';

const AcquisitionHistory = ({ history }) => {
  return (
    <div className="bg-surface rounded-lg border border-outline-variant flex flex-col h-48 mb-3 shrink-0">
      <div className="px-4 py-2 border-b border-outline-variant bg-surface-container-low flex justify-between items-center shrink-0">
        <h3 className="font-headline-sm text-sm font-semibold text-on-surface">Acquisition History</h3>
      </div>
      <div className="overflow-y-auto flex-1 p-2">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-surface z-10">
            <tr>
              <th className="px-3 py-1.5 text-[9px] font-semibold text-outline uppercase tracking-wider">Date</th>
              <th className="px-3 py-1.5 text-[9px] font-semibold text-outline uppercase tracking-wider">Device</th>
              <th className="px-3 py-1.5 text-[9px] font-semibold text-outline uppercase tracking-wider">Method</th>
              <th className="px-3 py-1.5 text-[9px] font-semibold text-outline uppercase tracking-wider">Duration</th>
              <th className="px-3 py-1.5 text-[9px] font-semibold text-outline uppercase tracking-wider">Size</th>
              <th className="px-3 py-1.5 text-[9px] font-semibold text-outline uppercase tracking-wider">Hash</th>
              <th className="px-3 py-1.5 text-[9px] font-semibold text-outline uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/30 text-xs">
            {history.map((item) => (
              <tr key={item.id} className="hover:bg-surface-variant/30 transition-colors">
                <td className="px-3 py-1.5 text-[10px] text-on-surface-variant">{item.date}</td>
                <td className="px-3 py-1.5 font-medium text-on-surface">{item.device}</td>
                <td className="px-3 py-1.5 text-[10px]">{item.method}</td>
                <td className="px-3 py-1.5 text-[10px] font-mono">{item.duration}</td>
                <td className="px-3 py-1.5 text-[10px] font-mono">{item.evidenceSize}</td>
                <td className="px-3 py-1.5 text-[10px] font-mono text-outline truncate max-w-[100px]">{item.hash}</td>
                <td className="px-3 py-1.5">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-medium ${
                    item.status === 'Completed' ? 'bg-secondary/10 text-secondary' : 'bg-tertiary/10 text-tertiary'
                  }`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AcquisitionHistory;
