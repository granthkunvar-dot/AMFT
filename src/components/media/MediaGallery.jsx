import React from 'react';

const MediaGallery = ({ data, selectedMediaId, onSelectMedia }) => {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-surface">
      {/* Toolbar */}
      <div className="p-2 border-b border-outline-variant bg-surface-container-lowest flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 border border-outline-variant rounded px-2 py-1 text-xs hover:bg-surface-variant text-on-surface-variant transition-colors">
             <span className="material-symbols-outlined text-[16px]">select_all</span>
             Select All
          </button>
          <div className="h-4 w-px bg-outline-variant/50 mx-1"></div>
          <button className="flex items-center gap-1 border border-primary/30 bg-primary/5 text-primary rounded px-2 py-1 text-xs hover:bg-primary/10 transition-colors font-medium">
             <span className="material-symbols-outlined text-[16px]">grid_view</span>
             Grid
          </button>
          <button className="flex items-center gap-1 border border-outline-variant rounded px-2 py-1 text-xs hover:bg-surface-variant text-on-surface-variant transition-colors">
             <span className="material-symbols-outlined text-[16px]">view_list</span>
             List
          </button>
        </div>
        
        <div className="flex items-center gap-2 text-xs">
           <span className="text-on-surface-variant">Sort by:</span>
           <select className="bg-surface border border-outline-variant rounded p-1 text-on-surface">
             <option>Date Created (Newest)</option>
             <option>Date Created (Oldest)</option>
             <option>File Size (Largest)</option>
             <option>File Name (A-Z)</option>
           </select>
        </div>
      </div>
      
      {/* Gallery Grid */}
      <div className="flex-1 overflow-y-auto p-4 bg-surface-container-low">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {data.map(item => {
            const isSelected = selectedMediaId === item.id;
            
            return (
              <div 
                key={item.id}
                onClick={() => onSelectMedia(item.id)}
                className={`flex flex-col bg-surface rounded-lg border shadow-sm cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-primary ring-2 ring-primary/20 shadow-md transform scale-[1.02]' 
                    : 'border-outline-variant hover:border-primary/50 hover:shadow-md'
                }`}
              >
                {/* Thumbnail Area */}
                <div className="relative aspect-square w-full bg-surface-variant rounded-t-lg overflow-hidden group">
                  {/* Mock Image */}
                  <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                  
                  {/* Badges Overlay (Top) */}
                  <div className="absolute top-1.5 left-1.5 right-1.5 flex justify-between items-start pointer-events-none">
                     <div className="flex flex-col gap-1">
                       {item.type === 'Video' && (
                         <span className="bg-black/60 text-white rounded p-0.5 backdrop-blur-sm flex items-center justify-center">
                           <span className="material-symbols-outlined text-[14px]">play_arrow</span>
                         </span>
                       )}
                       {item.deleted && (
                         <span className="bg-error/90 text-white rounded p-0.5 backdrop-blur-sm flex items-center justify-center" title="Deleted">
                           <span className="material-symbols-outlined text-[12px]">delete</span>
                         </span>
                       )}
                       {item.recovered && (
                         <span className="bg-secondary/90 text-white rounded p-0.5 backdrop-blur-sm flex items-center justify-center" title="Recovered">
                           <span className="material-symbols-outlined text-[12px]">recycling</span>
                         </span>
                       )}
                     </div>
                     <div className="flex flex-col gap-1 items-end">
                       {item.favorite && (
                         <span className="text-tertiary drop-shadow-md">
                           <span className="material-symbols-outlined text-[16px] font-solid">star</span>
                         </span>
                       )}
                       {item.gpsTagged && (
                         <span className="bg-black/60 text-white rounded p-0.5 backdrop-blur-sm flex items-center justify-center" title="GPS Tagged">
                           <span className="material-symbols-outlined text-[12px]">location_on</span>
                         </span>
                       )}
                     </div>
                  </div>
                  
                  {/* Checkbox Overlay */}
                  <div className={`absolute top-1.5 left-1.5 transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                    <input type="checkbox" checked={isSelected} readOnly className="rounded border-outline bg-surface accent-primary w-4 h-4 shadow-sm" />
                  </div>
                </div>
                
                {/* Meta Area */}
                <div className="p-2 flex flex-col gap-0.5 text-[10px]">
                  <div className="font-semibold text-on-surface truncate" title={item.name}>{item.name}</div>
                  <div className="flex justify-between text-outline font-mono">
                    <span>{item.size}</span>
                    <span>{item.resolution}</span>
                  </div>
                  <div className="text-on-surface-variant truncate">{item.created}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MediaGallery;
