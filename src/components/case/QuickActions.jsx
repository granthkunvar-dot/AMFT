import React from 'react';

import { useNavigate } from 'react-router-dom';
import { useNotification } from '../../context/NotificationContext';

const QuickActions = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const actions = [
    { title: 'Acquire Device', icon: 'phonelink_setup', path: '/acquisition', primary: true },
    { title: 'Evidence Explorer', icon: 'database', path: '/explorer' },
    { title: 'Browser Analysis', icon: 'travel_explore', path: '/browser' },
    { title: 'Media Analysis', icon: 'image_search', path: '/media' },
    { title: 'APK Analysis', icon: 'android', path: '/apk' },
    { title: 'Timeline', icon: 'timeline', path: '/timeline' },
    { title: 'Generate Report', icon: 'description', path: '/reports' },
    { title: 'Verify Hashes', icon: 'verified', path: '/explorer', flag: 'verify' }
  ];

  const handleAction = (act) => {
    navigate(act.path);
    if (act.flag === 'verify') {
      showNotification("Opening Evidence Explorer. Click 'Verify' in the right pane to verify case hashes.", "info");
    }
  };

  return (
    <div>
      <h3 className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Quick Actions</h3>
      <div className="grid grid-cols-1 gap-1">
        {actions.map((act, index) => (
          <button
            key={index}
            onClick={() => handleAction(act)}
            className={`flex items-center justify-between px-3 py-1 border rounded-md transition-colors text-left w-full group text-[11px] ${
              act.primary
                ? 'border-primary bg-primary-container/10 text-primary hover:bg-primary-container/20 hover:border-primary'
                : 'border-outline-variant bg-surface hover:bg-surface-variant text-on-surface'
            }`}
          >
            <span className="flex items-center gap-2 font-medium">
              <span className="material-symbols-outlined text-[14px]">{act.icon}</span>
              {act.title}
            </span>
            <span className="material-symbols-outlined text-[14px] opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
