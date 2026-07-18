import React from 'react';

const PriorityBadge = ({ priority }) => {
  let colorClasses = 'text-outline';
  let dotColor = 'bg-outline';
  
  if (priority === 'Critical') {
    colorClasses = 'text-error';
    dotColor = 'bg-error';
  } else if (priority === 'High') {
    colorClasses = 'text-tertiary-container';
    dotColor = 'bg-tertiary-container';
  } else if (priority === 'Medium') {
    colorClasses = 'text-primary';
    dotColor = 'bg-primary';
  }

  return (
    <span className={`flex items-center gap-1 text-xs font-medium ${colorClasses}`}>
      <span className={`w-2 h-2 rounded-full ${dotColor}`}></span>
      {priority}
    </span>
  );
};

export default PriorityBadge;
