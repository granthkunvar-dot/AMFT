import React from 'react';

const HexViewer = ({ hexData }) => {
  return (
    <div className="flex flex-col h-full bg-[#1e1e1e] rounded border border-outline-variant/30 overflow-hidden text-outline">
      {/* Hex Editor Toolbar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#252526] border-b border-outline-variant/20 shrink-0">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[14px]">data_object</span>
          <span className="font-semibold text-[11px] uppercase tracking-wider text-on-surface">Hex Viewer</span>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center bg-[#1e1e1e] rounded px-2 py-0.5 border border-outline-variant/20">
            <span className="text-[10px] mr-1">Search:</span>
            <input type="text" className="bg-transparent text-[10px] w-24 focus:outline-none text-on-surface" placeholder="Hex/ASCII" />
          </div>
          <div className="flex items-center bg-[#1e1e1e] rounded px-2 py-0.5 border border-outline-variant/20">
            <span className="text-[10px] mr-1">Jump:</span>
            <input type="text" className="bg-transparent text-[10px] w-16 focus:outline-none text-primary" placeholder="0x..." />
          </div>
        </div>
      </div>
      
      {/* Hex Content */}
      <div className="flex-1 overflow-auto p-2 font-mono text-[11px] leading-tight flex">
        {/* Offsets */}
        <div className="flex flex-col pr-4 border-r border-outline-variant/20 text-outline/50 select-none text-right">
          {hexData.bytes.map((_, i) => (
            <div key={i}>{(hexData.offsetStart + i * 16).toString(16).padStart(8, '0').toUpperCase()}</div>
          ))}
        </div>
        
        {/* Hex */}
        <div className="flex flex-col px-4 text-primary">
          {hexData.bytes.map((row, i) => (
            <div key={i} className="flex gap-1.5">
              {row.map((byte, j) => (
                <span key={j} className={j === 7 ? 'mr-2' : ''}>
                  {byte}
                </span>
              ))}
            </div>
          ))}
        </div>
        
        {/* ASCII */}
        <div className="flex flex-col pl-4 border-l border-outline-variant/20 text-secondary">
          {hexData.bytes.map((row, i) => {
            const ascii = row.map(hex => {
              const code = parseInt(hex, 16);
              return (code >= 32 && code <= 126) ? String.fromCharCode(code) : '.';
            }).join('');
            return <div key={i} className="whitespace-pre">{ascii}</div>;
          })}
        </div>
      </div>
    </div>
  );
};

export default HexViewer;
