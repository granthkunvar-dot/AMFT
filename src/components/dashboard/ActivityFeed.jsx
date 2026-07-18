import React from 'react';

const ActivityFeed = ({ data = [] }) => {
  return (
    <div className="bg-white rounded-xl border border-outline-variant p-4 soft-shadow flex-1 flex flex-col min-h-0">
      <div className="flex justify-between items-center mb-4 shrink-0">
        <h3 className="text-sm font-semibold text-on-surface">Recent Activity</h3>
        <a className="text-xs text-primary font-medium hover:underline" href="#">View All</a>
      </div>
      <div className="flex-1 overflow-y-auto pr-2 relative border-l-2 border-outline-variant/30 ml-2 space-y-4">
        {data.map((activity) => (
          <div key={activity.id} className="relative pl-4">
            <div className={`absolute w-2.5 h-2.5 ${activity.dotColor} rounded-full -left-[6px] top-1.5 border-2 border-white`}></div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-sm font-medium text-on-surface">{activity.title}</h4>
                <p className="text-[11px] text-on-surface-variant">{activity.desc}</p>
              </div>
              <span className="text-[10px] text-on-surface-variant">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
