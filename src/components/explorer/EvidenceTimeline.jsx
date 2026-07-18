import React from 'react';

const EvidenceTimeline = ({ timelineData }) => {
  return (
    <div className="flex-1 overflow-y-auto p-4 bg-surface rounded border border-outline-variant/50 h-full">
      <div className="relative border-l border-outline-variant ml-3 space-y-6">
        {timelineData.map((event) => {
          let dotColor = 'bg-primary';
          if (event.type === 'Access') dotColor = 'bg-secondary';
          if (event.type === 'Modification') dotColor = 'bg-tertiary';
          
          let icon = 'schedule';
          if (event.type === 'Access') icon = 'visibility';
          if (event.type === 'Modification') icon = 'edit';
          if (event.type === 'Creation') icon = 'add_circle';

          return (
            <div key={event.id} className="relative pl-6">
              <div className={`absolute -left-1.5 top-1 w-3 h-3 rounded-full ${dotColor} border border-surface shadow-sm`} />
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-2.5 shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`material-symbols-outlined text-[14px] ${dotColor.replace('bg-', 'text-')}`}>
                    {icon}
                  </span>
                  <span className="font-semibold text-xs text-on-surface">{event.type}</span>
                  <span className="font-mono text-[10px] text-outline ml-auto">{event.time}</span>
                </div>
                <p className="text-xs text-on-surface-variant">{event.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EvidenceTimeline;
