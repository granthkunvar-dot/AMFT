import React, { useState } from 'react';

const TABS = ['All', 'Images', 'Videos', 'Documents', 'Databases'];

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

const statusColor = { recovered: 'text-secondary', partial: 'text-[#F59E0B]', failed: 'text-error' };
const statusBg = { recovered: 'bg-secondary/10', partial: 'bg-[#F59E0B]/10', failed: 'bg-error/10' };

const RecoveryTable = ({ files, selectedId, onSelect }) => {
  const [activeTab, setActiveTab] = useState('All');

  const filtered = activeTab === 'All' ? files : files.filter((f) => f.category === activeTab);

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-surface overflow-hidden">
      {/* Tab bar */}
      <div className="flex border-b border-outline-variant bg-surface-container-lowest shrink-0 px-3">
        {TABS.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-3 py-2.5 text-xs font-medium border-b-2 transition-colors ${
              activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-surface-container-lowest border-b border-outline-variant">
            <tr>
              <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Name</th>
              <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Type</th>
              <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Size</th>
              <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Offset</th>
              <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Confidence</th>
              <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-10 text-on-surface-variant">No recovered files in this category.</td></tr>
            ) : filtered.map((file) => (
              <tr key={file.id} onClick={() => onSelect(file.id)}
                className={`border-b border-outline-variant/40 cursor-pointer transition-colors ${selectedId === file.id ? 'bg-primary/10' : 'hover:bg-surface-variant/50'}`}>
                <td className="px-3 py-2 font-mono">{file.name}</td>
                <td className="px-3 py-2">{file.type}</td>
                <td className="px-3 py-2">{formatSize(file.size)}</td>
                <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant">{file.offset}</td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-1">
                    <div className="h-1 w-16 bg-surface-variant rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${file.confidence * 100}%` }} />
                    </div>
                    <span className="text-[9px]">{Math.round(file.confidence * 100)}%</span>
                  </div>
                </td>
                <td className="px-3 py-2">
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-semibold ${statusColor[file.status]} ${statusBg[file.status]}`}>
                    {file.status.toUpperCase()}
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

export default RecoveryTable;
