import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../../context/NotificationContext';
import { useInvestigation } from '../../context/InvestigationContext';
import { dashboardApi } from '../../api/dashboardApi';

const TopNavbar = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const { activeCase, clearCase, isCaseLoaded, investigationState } = useInvestigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults(null);
      setShowDropdown(false);
      return;
    }
    const delayDebounce = setTimeout(async () => {
      try {
        const res = await dashboardApi.search(searchQuery);
        setSearchResults(res);
        setShowDropdown(true);
      } catch (err) {
        console.error(err);
      }
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const handleCloseInvestigation = () => {
    clearCase();
    showNotification('Investigation closed', 'info');
    navigate('/hub');
  };

  return (
    <nav className="flex justify-between items-center w-full h-[52px] px-gutter border-b border-outline-variant bg-white shadow-sm shrink-0 z-20">
      <div className="flex items-center gap-4">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate(isCaseLoaded ? '/dashboard' : '/hub')}
        >
          <span className="material-symbols-outlined text-primary text-3xl">security</span>
          <div className="flex flex-col">
            <span className="text-headline-sm font-headline-sm font-bold text-on-surface leading-tight">AMFT</span>
            <span className="text-label-caps font-label-caps text-on-surface-variant leading-none">Android Mobile Forensic Tool</span>
          </div>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="flex-1 max-w-md mx-6 relative z-30">
        <div className="relative flex items-center">
          <span className="material-symbols-outlined absolute left-3 text-[18px] text-outline">search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => { if (searchResults) setShowDropdown(true); }}
            placeholder="Global search cases, files, hashes, URLs..."
            className="w-full pl-9 pr-8 py-1.5 border border-outline-variant rounded-full text-xs bg-surface-container-lowest focus:outline-none focus:border-primary text-on-surface"
          />
          {searchQuery && (
            <button
              onClick={() => { setSearchQuery(''); setSearchResults(null); setShowDropdown(false); }}
              className="absolute right-3 hover:text-on-surface text-outline flex items-center"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>

        {/* Search Results Dropdown */}
        {showDropdown && searchResults && (
          <div className="absolute top-[38px] left-0 right-0 bg-white border border-outline-variant rounded-lg shadow-lg max-h-[300px] overflow-y-auto p-2 flex flex-col gap-2">
            {searchResults.cases?.length > 0 && (
              <div>
                <div className="text-[10px] uppercase font-bold text-primary px-2 mb-1">Cases</div>
                {searchResults.cases.map(c => (
                  <div
                    key={c.id}
                    onClick={() => { navigate('/cases'); setShowDropdown(false); setSearchQuery(''); }}
                    className="p-1.5 rounded hover:bg-surface-variant text-xs cursor-pointer flex justify-between"
                  >
                    <span className="font-semibold text-on-surface">{c.name}</span>
                    <span className="text-[10px] text-outline">{c.id}</span>
                  </div>
                ))}
              </div>
            )}
            {searchResults.files?.length > 0 && (
              <div>
                <div className="text-[10px] uppercase font-bold text-secondary px-2 mb-1">Files &amp; Hashes</div>
                {searchResults.files.map((f, i) => (
                  <div
                    key={i}
                    onClick={() => { navigate('/explorer'); setShowDropdown(false); setSearchQuery(''); }}
                    className="p-1.5 rounded hover:bg-surface-variant text-xs cursor-pointer flex flex-col"
                  >
                    <span className="font-semibold text-on-surface truncate">{f.path.split('/').pop()}</span>
                    <span className="text-[9px] text-outline font-mono truncate">{f.hash}</span>
                  </div>
                ))}
              </div>
            )}
            {searchResults.history?.length > 0 && (
              <div>
                <div className="text-[10px] uppercase font-bold text-tertiary px-2 mb-1">Browser History</div>
                {searchResults.history.map((h, i) => (
                  <div
                    key={i}
                    onClick={() => { navigate('/browser'); setShowDropdown(false); setSearchQuery(''); }}
                    className="p-1.5 rounded hover:bg-surface-variant text-xs cursor-pointer flex flex-col"
                  >
                    <span className="font-semibold text-on-surface truncate">{h.title}</span>
                    <span className="text-[9px] text-outline truncate">{h.url}</span>
                  </div>
                ))}
              </div>
            )}
            {Object.values(searchResults).every(arr => arr.length === 0) && (
              <div className="p-4 text-center text-xs text-outline">No records matched search query</div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-6">
          {/* Active Case Badge */}
          {isCaseLoaded ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 border border-secondary/30 bg-secondary/5 rounded-lg px-2.5 py-1 text-xs">
                <span className="material-symbols-outlined text-secondary text-[16px]">folder_open</span>
                <div className="flex flex-col leading-none">
                  <span className="font-semibold text-on-surface">{activeCase.name}</span>
                  <span className="text-[9px] text-on-surface-variant font-mono">{activeCase.id}</span>
                </div>
                {/* State Badge */}
                {(() => {
                  const map = {
                    WAITING_FOR_EVIDENCE: { text: 'No Evid.', cls: 'text-[#F59E0B] border-[#F59E0B]/20 bg-[#F59E0B]/5' },
                    ACQUIRING:            { text: 'Extracting', cls: 'text-primary border-primary/20 bg-primary/5 animate-pulse' },
                    PROCESSING:           { text: 'Indexing', cls: 'text-[#8B5CF6] border-[#8B5CF6]/20 bg-[#8B5CF6]/5 animate-pulse' },
                    READY:                { text: 'Ready',   cls: 'text-secondary border-secondary/20 bg-secondary/5' },
                    FAILED:               { text: 'Failed',   cls: 'text-error border-error/20 bg-error/5' },
                  };
                  const c = map[investigationState] ?? map.WAITING_FOR_EVIDENCE;
                  return (
                    <span className={`text-[8px] uppercase tracking-wider font-semibold border rounded px-1 shrink-0 ${c.cls}`}>
                      {c.text}
                    </span>
                  );
                })()}
                <button
                  onClick={handleCloseInvestigation}
                  title="Close Investigation"
                  className="ml-1 text-on-surface-variant hover:text-error transition-colors"
                >
                  <span className="material-symbols-outlined text-[14px]">close</span>
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate('/hub')}
              className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 text-xs text-on-surface-variant hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">folder_managed</span>
              <span>No Active Investigation</span>
            </button>
          )}

          <div className="flex items-center gap-2 text-on-surface-variant font-medium border-l border-outline-variant pl-4">
            <span className="material-symbols-outlined text-xl">account_circle</span>
            <span>Investigator: J. Doe</span>
          </div>
        </div>

        <div className="flex items-center gap-2 border-l border-outline-variant pl-4 ml-2">
          <button
            onClick={() => showNotification('No new critical forensic system alerts', 'info')}
            className="hover:bg-surface-container-low rounded-full p-2 transition-all relative"
          >
            <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="hover:bg-surface-container-low rounded-full p-2 transition-all"
          >
            <span className="material-symbols-outlined text-on-surface-variant">settings</span>
          </button>
          <button
            onClick={() => showNotification('Opening AMFT help manual PDF...', 'info')}
            className="hover:bg-surface-container-low rounded-full p-2 transition-all"
          >
            <span className="material-symbols-outlined text-on-surface-variant">help</span>
          </button>
          <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold ml-2">
            J
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;
