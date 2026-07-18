import React from 'react';

const KPICard = ({ title, value, icon, iconColor = 'text-primary', detail, detailColor = 'text-outline', detailClass = '' }) => {
  return (
    <div className="bg-surface rounded-lg border border-outline-variant p-3 soft-shadow flex flex-col justify-between h-20">
      <div className="flex items-center gap-2 text-on-surface-variant">
        <span className={`material-symbols-outlined text-[18px] ${iconColor}`}>
          {icon}
        </span>
        <span className="text-xs font-semibold truncate">{title}</span>
      </div>
      <div className="flex items-end justify-between mt-1">
        <div className="text-xl font-bold text-on-surface leading-none">{value}</div>
        <div className={`text-[9px] truncate max-w-[50%] text-right ${detailColor} ${detailClass}`} title={detail}>
          {detail}
        </div>
      </div>
    </div>
  );
};

export default KPICard;
