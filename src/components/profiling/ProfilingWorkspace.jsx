import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ScatterChart, Scatter, Cell } from 'recharts';
import { activityHeatmapData, connectionGraphData, mockMapPoints } from '../../data/profilingData';

const TABS = ['Overview', 'Search Activity', 'Locations', 'YouTube', 'Contacts', 'Calendar', 'Emails'];

const ProfilingWorkspace = ({ profileData, onSelect }) => {
  const [activeTab, setActiveTab] = useState('Overview');

  if (!profileData) {
    return (
      <div className="flex-1 flex items-center justify-center text-on-surface-variant text-sm">
        <span className="material-symbols-outlined text-3xl mr-2">cloud_download</span>
        No Takeout data loaded. Upload a Google Takeout ZIP to begin.
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-surface overflow-hidden">
      {/* Tab Bar */}
      <div className="flex border-b border-outline-variant bg-surface-container-lowest shrink-0 px-3 overflow-x-auto custom-scrollbar">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === tab
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4 bg-surface">
        {activeTab === 'Overview' && (
          <div className="flex flex-col gap-4 h-full">
            <div className="grid grid-cols-2 gap-4 flex-1 min-h-[250px]">
              {/* Heatmap */}
              <div className="border border-outline-variant rounded-lg bg-surface-container p-3 flex flex-col">
                <div className="text-xs font-semibold text-on-surface mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary">schedule</span>
                  Activity Heatmap (By Hour)
                </div>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activityHeatmapData}>
                      <XAxis dataKey="name" tick={{ fontSize: 9 }} />
                      <YAxis tick={{ fontSize: 9 }} />
                      <Tooltip contentStyle={{ fontSize: 10, backgroundColor: '#1E293B', border: '1px solid #334155' }} />
                      <Bar dataKey="value" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              
              {/* Connections */}
              <div className="border border-outline-variant rounded-lg bg-surface-container p-3 flex flex-col">
                <div className="text-xs font-semibold text-on-surface mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-secondary">group_work</span>
                  Top Connections (Interactions)
                </div>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={connectionGraphData} layout="vertical">
                      <XAxis type="number" tick={{ fontSize: 9 }} />
                      <YAxis dataKey="name" type="category" tick={{ fontSize: 9 }} width={80} />
                      <Tooltip contentStyle={{ fontSize: 10, backgroundColor: '#1E293B', border: '1px solid #334155' }} />
                      <Bar dataKey="interactions" radius={[0, 2, 2, 0]}>
                        {connectionGraphData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
            
            <div className="border border-outline-variant rounded-lg bg-surface-container p-3">
              <div className="text-xs font-semibold text-on-surface mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-[#8B5CF6]">person</span>
                Profile Summary
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div><span className="text-on-surface-variant">Primary Account:</span> <span className="font-mono text-primary">{profileData.summary.account_email}</span></div>
                <div><span className="text-on-surface-variant">Export Generated:</span> <span className="font-mono">{new Date(profileData.summary.export_date).toLocaleString()}</span></div>
                <div><span className="text-on-surface-variant">Data Completeness:</span> <span className="text-secondary font-semibold">High (7/7 modules parsed)</span></div>
                <div><span className="text-on-surface-variant">Total Data Size:</span> <span className="font-mono">1.4 GB</span></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Search Activity' && (
          <table className="w-full text-xs">
            <thead className="sticky top-0 bg-surface border-b border-outline-variant">
              <tr>
                <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Timestamp</th>
                <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Query</th>
                <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Service</th>
              </tr>
            </thead>
            <tbody>
              {profileData.searches.map((s, i) => (
                <tr key={i} onClick={() => onSelect({ type: 'search', data: s })}
                  className="border-b border-outline-variant/40 hover:bg-surface-variant/50 cursor-pointer">
                  <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant">{new Date(s.timestamp).toLocaleString()}</td>
                  <td className="px-3 py-2 text-on-surface font-medium">{s.query}</td>
                  <td className="px-3 py-2"><span className="px-1.5 py-0.5 rounded bg-surface-variant text-[9px] font-semibold">{s.service}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'Locations' && (
          <div className="flex flex-col h-full gap-4">
            <div className="border border-outline-variant rounded-lg bg-surface-container flex-1 relative overflow-hidden flex items-center justify-center">
              {/* Pseudo-map using scatter chart */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-on-surface-variant z-0">
                <span className="material-symbols-outlined text-6xl mb-2 opacity-20">map</span>
                <span className="text-sm opacity-50">Map View Placeholder</span>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <XAxis type="number" dataKey="x" hide domain={[0, 100]} />
                  <YAxis type="number" dataKey="y" hide domain={[0, 100]} />
                  <Tooltip cursor={{strokeDasharray: '3 3'}} contentStyle={{ fontSize: 10, backgroundColor: '#1E293B', border: '1px solid #334155' }} />
                  <Scatter name="Locations" data={mockMapPoints} fill="#ef4444" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            
            <div className="h-48 overflow-y-auto border border-outline-variant rounded-lg">
              <table className="w-full text-xs">
                <thead className="sticky top-0 bg-surface border-b border-outline-variant">
                  <tr>
                    <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Timestamp</th>
                    <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Coordinates</th>
                    <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Accuracy</th>
                    <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Activity</th>
                  </tr>
                </thead>
                <tbody>
                  {profileData.locations.map((loc, i) => (
                    <tr key={i} onClick={() => onSelect({ type: 'location', data: loc })}
                      className="border-b border-outline-variant/40 hover:bg-surface-variant/50 cursor-pointer">
                      <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant">{new Date(loc.timestamp).toLocaleString()}</td>
                      <td className="px-3 py-2 font-mono text-primary text-[10px]">{loc.latitude.toFixed(4)}, {loc.longitude.toFixed(4)}</td>
                      <td className="px-3 py-2">{loc.accuracy}m</td>
                      <td className="px-3 py-2"><span className="px-1.5 py-0.5 rounded bg-surface-variant text-[9px] font-semibold">{loc.activity_type || 'UNKNOWN'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'YouTube' && (
           <table className="w-full text-xs">
           <thead className="sticky top-0 bg-surface border-b border-outline-variant">
             <tr>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Timestamp</th>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Video Title</th>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Channel</th>
             </tr>
           </thead>
           <tbody>
             {profileData.youtube.map((yt, i) => (
               <tr key={i} onClick={() => onSelect({ type: 'youtube', data: yt })}
                 className="border-b border-outline-variant/40 hover:bg-surface-variant/50 cursor-pointer">
                 <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant">{new Date(yt.timestamp).toLocaleString()}</td>
                 <td className="px-3 py-2 text-on-surface font-medium">{yt.title}</td>
                 <td className="px-3 py-2 text-secondary">{yt.channel}</td>
               </tr>
             ))}
           </tbody>
         </table>
        )}

        {activeTab === 'Contacts' && (
           <table className="w-full text-xs">
           <thead className="sticky top-0 bg-surface border-b border-outline-variant">
             <tr>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Name</th>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Email</th>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Phone</th>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Last Contacted</th>
             </tr>
           </thead>
           <tbody>
             {profileData.contacts.map((c, i) => (
               <tr key={i} onClick={() => onSelect({ type: 'contact', data: c })}
                 className="border-b border-outline-variant/40 hover:bg-surface-variant/50 cursor-pointer">
                 <td className="px-3 py-2 text-on-surface font-semibold">{c.name}</td>
                 <td className="px-3 py-2 text-primary">{c.email || '-'}</td>
                 <td className="px-3 py-2 font-mono">{c.phone || '-'}</td>
                 <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant">{c.last_contacted ? new Date(c.last_contacted).toLocaleString() : '-'}</td>
               </tr>
             ))}
           </tbody>
         </table>
        )}

        {activeTab === 'Calendar' && (
           <table className="w-full text-xs">
           <thead className="sticky top-0 bg-surface border-b border-outline-variant">
             <tr>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Event Title</th>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Start Time</th>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">End Time</th>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Status</th>
             </tr>
           </thead>
           <tbody>
             {profileData.calendar.map((c, i) => (
               <tr key={i} onClick={() => onSelect({ type: 'calendar', data: c })}
                 className="border-b border-outline-variant/40 hover:bg-surface-variant/50 cursor-pointer">
                 <td className="px-3 py-2 text-on-surface font-medium">{c.title}</td>
                 <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant">{new Date(c.start_time).toLocaleString()}</td>
                 <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant">{new Date(c.end_time).toLocaleString()}</td>
                 <td className="px-3 py-2"><span className="px-1.5 py-0.5 rounded bg-surface-variant text-[9px] font-semibold">{c.status.toUpperCase()}</span></td>
               </tr>
             ))}
           </tbody>
         </table>
        )}

        {activeTab === 'Emails' && (
           <table className="w-full text-xs">
           <thead className="sticky top-0 bg-surface border-b border-outline-variant">
             <tr>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Timestamp</th>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Sender</th>
               <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Subject</th>
             </tr>
           </thead>
           <tbody>
             {profileData.emails.map((e, i) => (
               <tr key={i} onClick={() => onSelect({ type: 'email', data: e })}
                 className="border-b border-outline-variant/40 hover:bg-surface-variant/50 cursor-pointer">
                 <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant whitespace-nowrap">{new Date(e.timestamp).toLocaleString()}</td>
                 <td className="px-3 py-2 text-primary truncate max-w-[150px]">{e.sender}</td>
                 <td className="px-3 py-2 text-on-surface truncate max-w-[300px]">{e.subject}</td>
               </tr>
             ))}
           </tbody>
         </table>
        )}

      </div>
    </div>
  );
};

export default ProfilingWorkspace;
