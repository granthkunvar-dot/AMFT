import React from 'react';

const BrowserList = ({ browsers, selectedBrowserId, onSelectBrowser }) => {
  return (
    <div className="w-56 border-r border-outline-variant bg-surface-container-lowest flex flex-col shrink-0 h-full overflow-hidden">
      <div className="p-3 border-b border-outline-variant bg-surface shrink-0">
        <h3 className="font-headline-sm text-sm font-semibold text-on-surface mb-2">Detected Browsers</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {browsers.map(browser => {
          const isSelected = selectedBrowserId === browser.id;
          
          let healthColor = 'text-secondary';
          if (browser.health.includes('Corrupted')) healthColor = 'text-error';
          if (browser.health.includes('Encrypted')) healthColor = 'text-tertiary';

          return (
            <div 
              key={browser.id}
              onClick={() => onSelectBrowser(browser.id)}
              className={`p-2 rounded cursor-pointer transition-colors border ${
                isSelected 
                  ? 'bg-primary/5 border-primary shadow-sm' 
                  : 'bg-surface border-transparent hover:border-outline-variant/50 hover:bg-surface-variant/30'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5 text-on-surface font-semibold text-xs truncate">
                  <span className={`material-symbols-outlined text-[16px] ${isSelected ? 'text-primary' : 'text-primary/70'}`}>
                    {browser.icon}
                  </span>
                  {browser.name}
                </div>
              </div>
              
              <div className="flex flex-col gap-0.5 text-[9px] text-on-surface-variant ml-5">
                <div className="flex justify-between">
                  <span>Version:</span>
                  <span className="font-mono text-outline truncate ml-1">{browser.version}</span>
                </div>
                <div className="flex justify-between">
                  <span>Profile:</span>
                  <span className="font-mono text-outline truncate ml-1">{browser.profile}</span>
                </div>
                <div className="flex justify-between mt-0.5 border-t border-outline-variant/30 pt-0.5">
                  <span className={`font-semibold ${healthColor}`}>{browser.health}</span>
                  <span className="font-bold text-on-surface">{browser.artifacts}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BrowserList;
