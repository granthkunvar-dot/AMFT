import React from 'react';

const EvidenceToolbar = ({ search, setSearch, activeFilter, setActiveFilter, viewMode, setViewMode }) => {
  const filters = ['All', 'Images', 'Videos', 'Documents', 'Databases', 'Deleted', 'Recovered', 'Encrypted'];

  return (
    <div className="p-3 border-b border-outline-variant bg-surface flex flex-col gap-3 shrink-0">
      <div className="flex justify-between items-center">
        <div className="flex-1 max-w-2xl relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-outline">search</span>
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Global forensic search (Filename, Hash, Ext, MIME, Tags)..." 
            className="w-full bg-surface-container border border-outline-variant rounded-lg pl-10 pr-4 py-1.5 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 text-outline hover:text-primary p-1">
            <span className="material-symbols-outlined text-[18px]">tune</span>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setViewMode('List')}
            className={`flex items-center gap-1 border border-outline-variant rounded-md px-2 py-1 text-xs hover:bg-surface-variant text-on-surface-variant transition-colors ${viewMode === 'List' ? 'bg-surface-variant' : ''}`}
          >
            <span className="material-symbols-outlined text-[16px]">view_list</span>
            List
          </button>
          <button 
            onClick={() => setViewMode('Grid')}
            className={`flex items-center gap-1 border border-outline-variant rounded-md px-2 py-1 text-xs hover:bg-surface-variant text-on-surface-variant transition-colors ${viewMode === 'Grid' ? 'bg-surface-variant' : ''}`}
          >
            <span className="material-symbols-outlined text-[16px]">grid_view</span>
            Grid
          </button>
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
  );
};

export default EvidenceToolbar;
