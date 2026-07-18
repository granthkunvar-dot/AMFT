import React from 'react';

const StatusBadge = ({ status }) => {
  let colorClasses = 'bg-outline/10 text-on-surface-variant border-outline/20';
  if (status === 'Analysis' || status === 'Active') {
    colorClasses = 'bg-secondary/10 text-secondary border-secondary/20';
  } else if (status === 'Collection') {
    colorClasses = 'bg-primary-container/20 text-primary border-primary-container/30';
  } else if (status === 'Reporting') {
    colorClasses = 'bg-tertiary/10 text-tertiary border-tertiary/20';
  } else if (status === 'Archived' || status === 'Closed') {
    colorClasses = 'bg-outline/20 text-outline border-outline/30';
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${colorClasses}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
