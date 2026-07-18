import React from 'react';

const DetailRow = ({ label, value, icon, valueClass = "text-on-surface" }) => (
  <div className="flex justify-between items-start py-1 border-b border-outline-variant/30 last:border-0">
    <span className="text-on-surface-variant flex items-center gap-1 shrink-0 mt-0.5">
      {icon && <span className="material-symbols-outlined text-[14px] text-outline">{icon}</span>}
      {label}
    </span>
    <span className={`font-medium text-right break-all ml-4 ${valueClass}`} title={value}>{value}</span>
  </div>
);

export default DetailRow;
