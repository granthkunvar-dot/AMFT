import React from 'react';

const CaseToolbar = ({
  searchQuery,
  onSearchChange,
  sortKey,
  onSortChange,
  onArchiveSelected,
  onExportSelected,
  selectedCount,
  onCreateClick
}) => {
  return (
    <div className="flex justify-between items-center bg-surface-container rounded-lg p-2 border border-outline-variant mb-2 shrink-0">
      <div className="flex items-center gap-2">
        <div className="relative w-60">
          <span className="material-symbols-outlined absolute left-2.5 top-2 text-outline text-sm">search</span>
          <input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-8 pr-3 py-1 rounded-md border border-outline-variant bg-surface text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
            placeholder="Search Cases..."
            type="text"
          />
        </div>
        
        <div className="flex items-center gap-1 border border-outline-variant rounded-md bg-surface px-2 py-1 text-body-md text-on-surface">
          <span className="material-symbols-outlined text-sm text-outline">sort</span>
          <select
            value={sortKey}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-transparent border-none outline-none pr-4 text-xs font-semibold py-0.5"
          >
            <option value="id">Sort: Case ID</option>
            <option value="name">Sort: Name</option>
            <option value="date">Sort: Date</option>
            <option value="priority">Sort: Priority</option>
            <option value="investigator">Sort: Investigator</option>
            <option value="evidenceCount">Sort: Evidence Count</option>
          </select>
        </div>
        
        {selectedCount > 0 && (
          <>
            <div className="w-px h-6 bg-outline-variant mx-1"></div>
            <button
              onClick={onArchiveSelected}
              className="flex items-center gap-1 px-3 py-1 border border-outline-variant rounded-md bg-surface hover:bg-surface-variant text-xs text-error transition-colors"
            >
              <span className="material-symbols-outlined text-sm">archive</span> Archive ({selectedCount})
            </button>
            <button
              onClick={onExportSelected}
              className="flex items-center gap-1 px-3 py-1 border border-outline-variant rounded-md bg-surface hover:bg-surface-variant text-xs text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-sm">download</span> Export ({selectedCount})
            </button>
          </>
        )}
      </div>
      
      <div className="flex items-center gap-2">
        <button
          className="p-1.5 text-on-surface-variant hover:bg-surface-variant rounded-md transition-colors"
          title="Refresh"
          onClick={() => window.location.reload()}
        >
          <span className="material-symbols-outlined text-base">refresh</span>
        </button>
        <button className="flex items-center gap-1 px-3 py-1.5 border border-outline-variant rounded-md bg-surface hover:bg-surface-variant text-xs font-medium text-on-surface transition-colors">
          <span className="material-symbols-outlined text-sm">upload_file</span> Import Existing
        </button>
        <button
          onClick={onCreateClick}
          className="flex items-center gap-1 px-3 py-1.5 border border-primary bg-primary-container text-on-primary-container rounded-md hover:bg-primary hover:text-white text-xs font-medium transition-colors soft-shadow"
        >
          <span className="material-symbols-outlined text-sm">add</span> Create New Case
        </button>
      </div>
    </div>
  );
};

export default CaseToolbar;
