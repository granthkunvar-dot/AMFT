import React from 'react';

const MediaFilters = ({ categories, selectedCategory, setSelectedCategory, search, setSearch }) => {
  return (
    <div className="w-56 border-r border-outline-variant bg-surface-container-lowest flex flex-col shrink-0 h-full overflow-hidden">
      <div className="p-3 border-b border-outline-variant bg-surface shrink-0">
        <h3 className="font-headline-sm text-sm font-semibold text-on-surface mb-2">Media Filters</h3>
        <div className="relative mb-2">
          <span className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-[16px] text-outline">search</span>
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search media..." 
            className="w-full bg-surface-container border border-outline-variant rounded-md pl-8 pr-2 py-1 text-xs text-on-surface focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
        <h4 className="text-[10px] font-semibold text-outline uppercase tracking-wider mb-1 ml-1 mt-1">Categories</h4>
        {categories.map(cat => {
          const isSelected = selectedCategory === cat.id;
          const iconColor = cat.color || (isSelected ? 'text-primary' : 'text-primary/70');
          
          return (
            <div 
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center justify-between p-1.5 px-2 rounded cursor-pointer transition-colors border ${
                isSelected 
                  ? 'bg-primary/5 border-primary/30 text-primary font-medium' 
                  : 'border-transparent text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              <div className="flex items-center gap-2 text-xs">
                <span className={`material-symbols-outlined text-[16px] ${iconColor}`}>
                  {cat.icon}
                </span>
                {cat.name}
              </div>
              <span className={`text-[10px] ${isSelected ? 'font-bold' : 'text-outline font-mono'}`}>
                {cat.count}
              </span>
            </div>
          );
        })}

        <div className="border-t border-outline-variant/50 mt-4 pt-3 space-y-3 px-1">
           <div>
             <label className="text-[10px] font-semibold text-outline uppercase tracking-wider mb-1 block">Date Filter</label>
             <select className="w-full bg-surface border border-outline-variant rounded text-xs p-1 text-on-surface">
               <option>Any Time</option>
               <option>Past 24 Hours</option>
               <option>Past Week</option>
               <option>Past Month</option>
               <option>Custom Range...</option>
             </select>
           </div>
           <div>
             <label className="text-[10px] font-semibold text-outline uppercase tracking-wider mb-1 block">Camera Model</label>
             <select className="w-full bg-surface border border-outline-variant rounded text-xs p-1 text-on-surface">
               <option>All Cameras</option>
               <option>Google Pixel 7</option>
               <option>Apple iPhone 13</option>
               <option>Samsung Galaxy S22</option>
             </select>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MediaFilters;
