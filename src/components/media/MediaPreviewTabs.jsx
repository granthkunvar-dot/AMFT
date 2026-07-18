import React, { useState } from 'react';
import { mediaAnalyticsData, mediaTimelineData } from '../../data/mediaData';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface-container-highest border border-outline-variant p-2 rounded shadow-md text-[10px]">
        <p className="font-semibold text-on-surface mb-1">{payload[0].payload.name}</p>
        <p className="text-primary">{`Count: ${payload[0].value || payload[0].payload.usage}`}</p>
      </div>
    );
  }
  return null;
};

const MediaPreviewTabs = ({ item }) => {
  const [activeTab, setActiveTab] = useState('Preview');
  const tabs = ['Preview', 'EXIF', 'GPS Map', 'Timeline', 'Analytics'];

  return (
    <div className="h-72 border-t border-outline-variant bg-surface flex flex-col shrink-0">
      {/* Tab Header */}
      <div className="flex border-b border-outline-variant bg-surface-container-lowest overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors border-b-2 ${
              activeTab === tab 
                ? 'border-primary text-primary bg-primary/5' 
                : 'border-transparent text-on-surface-variant hover:bg-surface-variant'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      
      {/* Tab Content */}
      <div className="flex-1 p-3 overflow-hidden bg-surface-container-low relative flex flex-col">
        {!item && activeTab !== 'Analytics' ? (
          <div className="h-full flex items-center justify-center text-outline">
            Select a media item to view details
          </div>
        ) : (
          <>
            {activeTab === 'Preview' && (
              <div className="flex-1 flex justify-center items-center bg-[#1e1e1e] rounded overflow-hidden relative">
                 <img src={item.url} alt={item.name} className="max-h-full max-w-full object-contain" />
                 <div className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] px-2 py-1 rounded backdrop-blur-sm font-mono">
                    {item.resolution} • {item.size}
                 </div>
              </div>
            )}
            
            {activeTab === 'EXIF' && (
              <div className="h-full overflow-y-auto bg-surface rounded border border-outline-variant/50 p-4">
                <h4 className="font-semibold text-xs text-on-surface mb-3 border-b border-outline-variant pb-1">EXIF Extraction Data</h4>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[10px]">
                  <div className="flex justify-between border-b border-outline-variant/30 py-1"><span className="text-outline">Camera Make:</span><span className="font-mono text-on-surface">Google</span></div>
                  <div className="flex justify-between border-b border-outline-variant/30 py-1"><span className="text-outline">Camera Model:</span><span className="font-mono text-on-surface">{item.camera}</span></div>
                  <div className="flex justify-between border-b border-outline-variant/30 py-1"><span className="text-outline">Software:</span><span className="font-mono text-on-surface">{item.application}</span></div>
                  <div className="flex justify-between border-b border-outline-variant/30 py-1"><span className="text-outline">Date Taken:</span><span className="font-mono text-on-surface">{item.created}</span></div>
                  <div className="flex justify-between border-b border-outline-variant/30 py-1"><span className="text-outline">ISO:</span><span className="font-mono text-on-surface">{item.iso}</span></div>
                  <div className="flex justify-between border-b border-outline-variant/30 py-1"><span className="text-outline">Exposure:</span><span className="font-mono text-on-surface">{item.exposure}</span></div>
                  <div className="flex justify-between border-b border-outline-variant/30 py-1"><span className="text-outline">Lens:</span><span className="font-mono text-on-surface">{item.lens}</span></div>
                  <div className="flex justify-between border-b border-outline-variant/30 py-1"><span className="text-outline">Orientation:</span><span className="font-mono text-on-surface">{item.orientation}</span></div>
                  <div className="flex justify-between border-b border-outline-variant/30 py-1"><span className="text-outline">Flash:</span><span className="font-mono text-on-surface">Did not fire</span></div>
                  <div className="flex justify-between border-b border-outline-variant/30 py-1"><span className="text-outline">White Balance:</span><span className="font-mono text-on-surface">Auto</span></div>
                </div>
              </div>
            )}
            
            {activeTab === 'GPS Map' && (
              <div className="h-full bg-surface-variant rounded border border-outline-variant/50 relative overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 opacity-30 pattern-bg"></div>
                 <div className="relative z-10 flex flex-col items-center text-center p-4">
                    <span className="material-symbols-outlined text-4xl text-primary mb-2">map</span>
                    <h3 className="text-sm font-bold text-on-surface mb-1">GPS Data Plotted</h3>
                    <p className="text-xs text-on-surface-variant mb-2">Latitude/Longitude extracted from EXIF.</p>
                    <div className="bg-surface border border-outline-variant rounded p-2 text-xs font-mono text-on-surface">
                       {item.gps} • Altitude: {item.altitude}
                    </div>
                 </div>
              </div>
            )}
            
            {activeTab === 'Timeline' && (
              <div className="h-full overflow-y-auto p-4 bg-surface rounded border border-outline-variant/50 relative">
                 <div className="absolute left-7 top-4 bottom-4 w-0.5 bg-outline-variant/50"></div>
                 <div className="space-y-4">
                   {mediaTimelineData.map((event) => (
                     <div key={event.id} className="relative flex items-center gap-4 pl-1">
                       <div className="w-[42px] shrink-0 font-mono text-[10px] text-outline text-right">{event.time}</div>
                       <div className={`w-6 h-6 rounded-full bg-surface border-2 border-primary flex items-center justify-center shrink-0 z-10 shadow-sm`}>
                         <span className="material-symbols-outlined text-[12px] text-primary">circle</span>
                       </div>
                       <div className="bg-surface-container-low border border-outline-variant rounded p-2 text-xs text-on-surface shadow-sm flex-1">
                         {event.desc}
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
            )}
          </>
        )}
        
        {activeTab === 'Analytics' && (
          <div className="h-full flex gap-4">
             {/* Media Sources */}
             <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex flex-col soft-shadow">
               <h3 className="text-xs font-semibold text-on-surface mb-2">Media Sources</h3>
               <div className="flex-1 min-h-0 relative">
                 <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                     <Pie data={mediaAnalyticsData.mediaSources} cx="50%" cy="50%" innerRadius="50%" outerRadius="80%" paddingAngle={2} dataKey="value" stroke="none">
                       {mediaAnalyticsData.mediaSources.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.fill} />
                       ))}
                     </Pie>
                     <Tooltip content={<CustomTooltip />} />
                   </PieChart>
                 </ResponsiveContainer>
               </div>
             </div>
             
             {/* Camera Usage */}
             <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex flex-col soft-shadow">
               <h3 className="text-xs font-semibold text-on-surface mb-2">Camera Usage</h3>
               <div className="flex-1 min-h-0 relative">
                 <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={mediaAnalyticsData.cameraUsage} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                     <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#8b929a' }} tickLine={false} axisLine={false} />
                     <YAxis tick={{ fontSize: 9, fill: '#8b929a' }} tickLine={false} axisLine={false} />
                     <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                     <Bar dataKey="usage" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                   </BarChart>
                 </ResponsiveContainer>
               </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MediaPreviewTabs;
