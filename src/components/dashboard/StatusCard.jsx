import React from 'react';

const StatusCard = ({ title }) => {
  return (
    <div className="flex items-center gap-2 text-sm text-on-surface">
      <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
      {title}
    </div>
  );
};

export default StatusCard;
