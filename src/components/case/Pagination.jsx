import React from 'react';

const Pagination = ({
  totalEntries,
  entriesPerPage,
  currentPage,
  onPageChange
}) => {
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startEntry = (currentPage - 1) * entriesPerPage + 1;
  const endEntry = Math.min(currentPage * entriesPerPage, totalEntries);

  return (
    <div className="bg-surface-container-low px-md py-1.5 border-t border-outline-variant flex justify-between items-center text-xs text-on-surface-variant shrink-0">
      <span>
        Showing {totalEntries > 0 ? startEntry : 0} to {endEntry} of {totalEntries} entries
      </span>
      <div className="flex gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-2 py-1 border border-outline-variant rounded hover:bg-surface bg-surface-container-lowest disabled:opacity-50 disabled:hover:bg-surface-container-lowest"
        >
          &lt;
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-2 py-1 border rounded font-medium ${
              page === currentPage
                ? 'border-primary bg-primary-container text-on-primary-container'
                : 'border-outline-variant bg-surface-container-lowest hover:bg-surface'
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="px-2 py-1 border border-outline-variant rounded hover:bg-surface bg-surface-container-lowest disabled:opacity-50 disabled:hover:bg-surface-container-lowest"
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default Pagination;
