import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../../context/NotificationContext';

const QuickActions = ({ data = [] }) => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const handleClick = (title) => {
    switch (title) {
      case 'Create New Case':
        navigate('/cases');
        showNotification("Redirected to Case Management. Click 'New Case' to begin.", "info");
        break;
      case 'Connect Device':
        navigate('/acquisition');
        break;
      case 'Import Backup':
        showNotification("Select a cloud/Takeout backup to import...", "info");
        break;
      case 'Import Evidence Folder':
        showNotification("Opening local directory selector to import evidence...", "info");
        break;
      case 'Generate Report':
        navigate('/reports');
        break;
      default:
        showNotification(`Action: ${title}`, "info");
    }
  };

  return (
    <div className="bg-white rounded-xl border border-outline-variant p-4 soft-shadow shrink-0">
      <h3 className="text-sm font-semibold text-on-surface mb-4">Quick Actions</h3>
      <div className="flex flex-col gap-2">
        {data.map((action, index) => (
          <React.Fragment key={index}>
            <button 
              onClick={() => handleClick(action.title)}
              className="flex items-center justify-between w-full p-2 text-sm text-primary hover:bg-surface-container-low rounded transition-colors group"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">{action.icon}</span>
                <span className="font-medium">{action.title}</span>
              </div>
              <span className="material-symbols-outlined text-[18px] opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
            </button>
            {index < data.length - 1 && (
              <div className="h-[1px] bg-outline-variant/30 w-full"></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
