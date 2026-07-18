import React, { useState } from 'react';

const SignatureSelector = ({ signatures, onToggle }) => (
  <div className="space-y-1">
    <div className="text-[10px] font-semibold text-on-surface-variant mb-2">SELECT SIGNATURES</div>
    {signatures.map((sig) => (
      <label key={sig.id} className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-colors ${
        sig.selected ? 'bg-primary/10 border-primary/30 text-primary' : 'bg-surface border-outline-variant text-on-surface-variant hover:bg-surface-variant'
      }`}>
        <input type="checkbox" checked={sig.selected} onChange={() => onToggle(sig.id)} className="accent-primary" />
        <span className="material-symbols-outlined text-[14px]">{sig.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-medium truncate">{sig.label}</div>
          <div className="text-[9px] font-mono truncate">{sig.header}</div>
        </div>
      </label>
    ))}
  </div>
);

const RecoveryLeftPane = ({ signatures, onToggle, onStartCarving }) => {
  const [tab, setTab] = useState('carve');
  return (
    <div className="w-56 border-r border-outline-variant bg-surface-container-lowest flex flex-col shrink-0 overflow-y-auto">
      <div className="flex border-b border-outline-variant bg-surface-container-lowest shrink-0">
        {[{id: 'carve', label: 'Carving'}, {id: 'sqlite', label: 'SQLite'}].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex-1 py-2 text-[10px] font-medium transition-colors ${tab === t.id ? 'text-primary border-b-2 border-primary' : 'text-on-surface-variant'}`}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="flex-1 p-3 overflow-y-auto">
        {tab === 'carve' && (
          <div className="space-y-3">
            <SignatureSelector signatures={signatures} onToggle={onToggle} />
            <button onClick={onStartCarving}
              className="w-full flex items-center justify-center gap-2 py-2 bg-primary text-on-primary rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors">
              <span className="material-symbols-outlined text-[16px]">play_arrow</span>
              Start Carving
            </button>
          </div>
        )}
        {tab === 'sqlite' && (
          <div className="space-y-2">
            <div className="text-[10px] font-semibold text-on-surface-variant mb-2">SQLite RECOVERY</div>
            {[
              { icon: 'history', label: 'WAL Recovery', desc: 'Parse Write-Ahead Log' },
              { icon: 'recycling', label: 'Freelist Carve', desc: 'Recover deleted rows' },
            ].map(({ icon, label, desc }) => (
              <button key={label} className="w-full flex items-start gap-2 p-2.5 rounded-lg border border-outline-variant bg-surface text-left hover:bg-surface-variant transition-colors">
                <span className="material-symbols-outlined text-[16px] text-primary mt-0.5">{icon}</span>
                <div>
                  <div className="text-xs font-medium text-on-surface">{label}</div>
                  <div className="text-[10px] text-on-surface-variant">{desc}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecoveryLeftPane;
