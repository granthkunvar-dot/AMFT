import React, { useRef } from 'react';
import { useNotification } from '../../context/NotificationContext';

const ApkQuickActions = ({ onUpload }) => {
  const { showNotification } = useNotification();
  const fileInputRef = useRef(null);

  const handleAction = (label) => {
    if (label === 'Upload APK') {
      fileInputRef.current?.click();
    } else if (label === 'Export Analysis') {
      showNotification("APK analysis report exported successfully", "success");
    } else if (label === 'Flag as Malicious') {
      showNotification("APK flagged as malicious and added to case risk manifest", "warning");
    } else if (label === 'Bookmark APK') {
      showNotification("APK details bookmarked", "success");
    }
  };

  return (
    <div className="p-3 border-t border-outline-variant space-y-2 shrink-0">
      <div className="text-xs font-semibold text-on-surface mb-2">Quick Actions</div>
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept=".apk" 
        onChange={(e) => {
          if (e.target.files[0] && onUpload) {
            onUpload(e.target.files[0]);
          }
          e.target.value = '';
        }} 
      />
      {[
        { icon: 'upload_file', label: 'Upload APK' },
        { icon: 'summarize', label: 'Export Analysis' },
        { icon: 'flag', label: 'Flag as Malicious' },
        { icon: 'bookmark_add', label: 'Bookmark APK' },
      ].map(({ icon, label }) => (
        <button 
          key={label} 
          onClick={() => handleAction(label)}
          className="flex items-center gap-2 w-full p-2 rounded-lg border border-outline-variant bg-surface text-xs hover:bg-surface-variant transition-colors text-on-surface"
        >
          <span className="material-symbols-outlined text-[16px] text-outline">{icon}</span>
          {label}
        </button>
      ))}
    </div>
  );
};

export default ApkQuickActions;
