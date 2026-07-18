import React from 'react';

const BrowserTimeline = ({ timelineData }) => {
  return (
    <div className="h-full overflow-y-auto p-4 bg-surface relative">
       <div className="absolute left-7 top-4 bottom-4 w-0.5 bg-outline-variant/50"></div>
       
       <div className="space-y-4">
         {timelineData.map((event) => {
           let icon = 'public';
           let color = 'text-primary';
           
           if (event.desc.includes('Downloaded')) {
             icon = 'download';
             color = 'text-tertiary';
           } else if (event.desc.includes('Closed')) {
             icon = 'close';
             color = 'text-error';
           }

           return (
             <div key={event.id} className="relative flex items-center gap-4 pl-1">
               <div className="w-[42px] shrink-0 font-mono text-[10px] text-outline text-right">
                 {event.time}
               </div>
               
               <div className={`w-6 h-6 rounded-full bg-surface border-2 border-outline-variant flex items-center justify-center shrink-0 z-10 shadow-sm`}>
                 <span className={`material-symbols-outlined text-[14px] ${color}`}>{icon}</span>
               </div>
               
               <div className="bg-surface-container-low border border-outline-variant rounded p-2 text-xs text-on-surface shadow-sm flex-1 max-w-lg">
                 {event.desc}
               </div>
             </div>
           );
         })}
       </div>
    </div>
  );
};

export default BrowserTimeline;
