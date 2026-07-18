import React from 'react';
import { useNotification } from '../../context/NotificationContext';

const ProfilingInspector = ({ selectedItem }) => {
  const { showNotification } = useNotification();

  if (!selectedItem) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4 text-on-surface-variant text-center">
        <span className="material-symbols-outlined text-4xl mb-2">touch_app</span>
        <span className="text-xs">Select a row in the workspace to view details here</span>
      </div>
    );
  }

  const { type, data } = selectedItem;

  const renderDetails = () => {
    switch (type) {
      case 'location':
        return [
          { label: 'Timestamp', value: new Date(data.timestamp).toLocaleString() },
          { label: 'Latitude', value: data.latitude },
          { label: 'Longitude', value: data.longitude },
          { label: 'Accuracy', value: `${data.accuracy} meters` },
          { label: 'Activity', value: data.activity_type || 'Unknown' },
          { label: 'Velocity', value: data.velocity ? `${data.velocity} m/s` : 'N/A' },
        ];
      case 'search':
        return [
          { label: 'Timestamp', value: new Date(data.timestamp).toLocaleString() },
          { label: 'Query', value: data.query },
          { label: 'Service', value: data.service },
        ];
      case 'youtube':
        return [
          { label: 'Timestamp', value: new Date(data.timestamp).toLocaleString() },
          { label: 'Title', value: data.title },
          { label: 'Channel', value: data.channel },
          { label: 'URL', value: data.url },
        ];
      case 'contact':
        return [
          { label: 'Name', value: data.name },
          { label: 'Email', value: data.email || 'N/A' },
          { label: 'Phone', value: data.phone || 'N/A' },
          { label: 'Last Contacted', value: data.last_contacted ? new Date(data.last_contacted).toLocaleString() : 'N/A' },
        ];
      case 'calendar':
        return [
          { label: 'Title', value: data.title },
          { label: 'Start Time', value: new Date(data.start_time).toLocaleString() },
          { label: 'End Time', value: new Date(data.end_time).toLocaleString() },
          { label: 'Status', value: data.status },
          { label: 'Attendees', value: data.attendees },
        ];
      case 'email':
        return [
          { label: 'Timestamp', value: new Date(data.timestamp).toLocaleString() },
          { label: 'Subject', value: data.subject },
          { label: 'Sender', value: data.sender },
          { label: 'Snippet', value: data.snippet },
        ];
      default:
        return [];
    }
  };

  const details = renderDetails();

  return (
    <div className="flex-1 p-3 overflow-y-auto">
      <div className="text-xs font-semibold text-on-surface mb-3 flex items-center gap-2 uppercase tracking-wide">
        <span className="material-symbols-outlined text-[16px] text-primary">info</span>
        {type} Details
      </div>
      
      <div className="space-y-2 text-[11px]">
        {details.map(({ label, value }) => (
          <div key={label} className="flex flex-col py-1.5 border-b border-outline-variant/50">
            <span className="text-[10px] text-on-surface-variant mb-0.5">{label}</span>
            <span className="font-medium text-on-surface break-words">{value}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-outline-variant pt-3 space-y-2">
         <div className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wide">Actions</div>
         <button 
           onClick={() => showNotification(`Flagged ${type} entry for report inclusion`, "success")}
           className="w-full text-left px-3 py-1.5 rounded bg-surface border border-outline-variant text-[10px] hover:bg-surface-variant transition-colors flex items-center gap-2"
         >
            <span className="material-symbols-outlined text-[14px]">flag</span>
            Flag for Report
         </button>
         <button 
           onClick={() => {
             navigator.clipboard.writeText(JSON.stringify(data));
             showNotification("Copied item data to clipboard", "success");
           }}
           className="w-full text-left px-3 py-1.5 rounded bg-surface border border-outline-variant text-[10px] hover:bg-surface-variant transition-colors flex items-center gap-2"
         >
            <span className="material-symbols-outlined text-[14px]">content_copy</span>
            Copy Data
         </button>
      </div>
    </div>
  );
};

export default ProfilingInspector;
