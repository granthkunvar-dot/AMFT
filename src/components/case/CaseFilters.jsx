import React from 'react';

const CaseFilters = ({ activeFilter, onFilterChange, filterCounts }) => {
  const chips = ['All', 'Collection', 'Analysis', 'Reporting', 'Archived'];

  return (
    <div className="flex gap-2 mb-2 shrink-0">
      {chips.map((chip) => {
        const isActive = activeFilter === chip;
        const count = filterCounts[chip] || 0;
        return (
          <button
            key={chip}
            onClick={() => onFilterChange(chip)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
              isActive
                ? 'bg-primary text-white border-primary shadow-sm'
                : 'bg-white text-on-surface-variant border-outline-variant hover:bg-surface-variant'
            }`}
          >
            {chip} {count > 0 && <span className="opacity-70 ml-1">({count})</span>}
          </button>
        );
      })}
    </div>
  );
};

export default CaseFilters;
