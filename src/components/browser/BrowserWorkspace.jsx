import React, { useState } from 'react';
import BrowserAnalytics from './BrowserAnalytics';
import BrowserTimeline from './BrowserTimeline';
import { analyticsData, timelineData } from '../../data/browserData';

const BrowserWorkspace = ({ historyData = [], selectedRecordId, onSelectRecord }) => {
  const [activeTab, setActiveTab] = useState('History');
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  
  const tabs = ['Analytics', 'Timeline', 'History', 'Downloads', 'Bookmarks', 'Cookies', 'Passwords', 'Searches'];
  const filters = ['All', 'Visited Today', 'Deleted', 'Recovered', 'HTTPS', 'HTTP', 'Suspicious Domains'];

  // Filter historyData
  const filteredHistory = historyData.filter((record) => {
    // Category Filter
    if (activeFilter !== 'All') {
      if (activeFilter === 'Deleted' && !record.deleted) return false;
      if (activeFilter === 'Recovered' && !record.recovered) return false;
      if (activeFilter === 'HTTPS' && !record.url.startsWith('https://')) return false;
      if (activeFilter === 'HTTP' && !record.url.startsWith('http://')) return false;
      if (activeFilter === 'Suspicious Domains' && !record.suspicious) return false;
      if (activeFilter === 'Visited Today' && !record.timestamp.includes('Today')) return false; // mock check
    }

    // Search Query
    if (search) {
      const q = search.toLowerCase();
      return (
        record.title.toLowerCase().includes(q) ||
        record.url.toLowerCase().includes(q) ||
        record.timestamp.toLowerCase().includes(q)
      );
    }

    return true;
  });

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-surface">
      {/* Tabs */}
      <div className="flex border-b border-outline-variant bg-surface-container-lowest overflow-x-auto no-scrollbar shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors border-b-2 ${
              activeTab === tab 
                ? 'border-primary text-primary bg-primary/5' 
                : 'border-transparent text-on-surface-variant hover:bg-surface-variant'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      
      {/* Search & Filters (Only show on data tabs, not analytics/timeline) */}
      {(activeTab !== 'Analytics' && activeTab !== 'Timeline') && (
        <div className="p-3 border-b border-outline-variant bg-surface flex flex-col gap-3 shrink-0">
          <div className="flex justify-between items-center">
            <div className="flex-1 max-w-2xl relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-outline">search</span>
              <input 
                type="text" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Search ${activeTab.toLowerCase()}...`}
                className="w-full bg-surface-container border border-outline-variant rounded-lg pl-10 pr-4 py-1.5 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-[10px] font-semibold text-outline uppercase tracking-wider mr-2">Filters:</span>
            {filters.map(f => {
              const isActive = activeFilter === f;
              return (
                <button 
                  key={f} 
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border whitespace-nowrap transition-colors ${
                    f === 'Deleted' ? (isActive ? 'bg-error text-on-error border-error' : 'border-error/30 text-error hover:bg-error/10') :
                    f === 'Recovered' ? (isActive ? 'bg-secondary text-on-secondary border-secondary' : 'border-secondary/30 text-secondary hover:bg-secondary/10') :
                    (isActive ? 'bg-primary text-on-primary border-primary' : 'border-outline-variant text-on-surface-variant hover:bg-surface-variant')
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Workspace Content */}
      <div className="flex-1 overflow-hidden relative">
        {activeTab === 'Analytics' && <BrowserAnalytics analyticsData={analyticsData} />}
        {activeTab === 'Timeline' && <BrowserTimeline timelineData={timelineData} />}
        
        {activeTab === 'History' && (
          <div className="h-full overflow-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead className="bg-surface-container-lowest sticky top-0 z-10 shadow-sm border-b border-outline-variant">
                <tr>
                  <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider w-8 text-center">
                    <input type="checkbox" className="rounded border-outline-variant bg-surface accent-primary" />
                  </th>
                  <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Timestamp</th>
                  <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Title / Domain</th>
                  <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider text-right">Visits</th>
                  <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Transition</th>
                  <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/50 text-xs">
                {filteredHistory.map((record) => {
                  const isSelected = selectedRecordId === record.id;
                  
                  let statusStyle = 'bg-surface-variant text-on-surface-variant';
                  if (record.deleted && !record.recovered) statusStyle = 'bg-error/10 text-error border border-error/20';
                  if (record.recovered) statusStyle = 'bg-secondary/10 text-secondary border border-secondary/20';

                  return (
                    <tr 
                      key={record.id} 
                      onClick={() => onSelectRecord(record.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-primary/5' : 'hover:bg-surface-variant/30'
                      }`}
                    >
                      <td className="px-3 py-1.5 text-center" onClick={(e) => e.stopPropagation()}>
                        <input type="checkbox" className="rounded border-outline-variant bg-surface accent-primary" />
                      </td>
                      <td className="px-3 py-1.5 font-mono text-outline text-[10px]">{record.timestamp}</td>
                      <td className="px-3 py-1.5">
                        <div className={`font-medium ${record.deleted && !record.recovered ? 'line-through text-error' : 'text-on-surface'} truncate max-w-xs`} title={record.title}>
                          {record.title}
                        </div>
                        <div className="text-[10px] text-outline truncate max-w-xs">
                          {record.domain}
                        </div>
                      </td>
                      <td className="px-3 py-1.5 text-right font-mono text-outline">{record.visitCount}</td>
                      <td className="px-3 py-1.5 text-on-surface-variant text-[10px]">{record.transition}</td>
                      <td className="px-3 py-1.5">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium ${statusStyle}`}>
                          {record.deleted ? (record.recovered ? 'Recovered' : 'Deleted') : 'Active'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        
        {/* Placeholder for other tabs */}
        {['Downloads', 'Bookmarks', 'Cookies', 'Passwords', 'Searches'].includes(activeTab) && (
          <div className="h-full flex items-center justify-center text-outline">
            <div className="text-center">
              <span className="material-symbols-outlined text-4xl mb-2 text-primary/50">construction</span>
              <p className="text-xs">{activeTab} table under construction</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowserWorkspace;
