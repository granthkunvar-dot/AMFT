import React from 'react';

const StatCard = ({ title, value, icon, trend, change, iconColor, changeColor }) => {
  const isUp = trend === 'up';
  
  return (
    <div className="bg-white rounded-lg border border-outline-variant p-3 soft-shadow flex flex-col h-20">
      <div className="flex items-center gap-2 text-on-surface-variant mb-auto">
        <span className={`material-symbols-outlined text-[18px] ${iconColor}`}>{icon}</span>
        <span className="text-xs font-semibold">{title}</span>
      </div>
      <div>
        <div className="text-xl font-bold text-on-surface leading-none">{value}</div>
        <div className={`flex items-center gap-0.5 text-[10px] mt-1 ${changeColor || (isUp ? 'text-secondary' : 'text-error')}`}>
          {trend && (
            <span className="material-symbols-outlined text-[12px]">
              {isUp ? 'arrow_upward' : 'arrow_downward'}
            </span>
          )}
          <span>{change}</span>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
