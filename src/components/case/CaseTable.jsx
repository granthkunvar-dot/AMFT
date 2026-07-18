import React from 'react';
import CaseRow from './CaseRow';

const CaseTable = ({
  cases,
  selectedCaseId,
  onSelectCase,
  checkedCaseIds,
  onCheckToggle,
  onCheckAllToggle
}) => {
  const isAllChecked = cases.length > 0 && cases.every((c) => checkedCaseIds.includes(c.id));
  const isSomeChecked = cases.length > 0 && cases.some((c) => checkedCaseIds.includes(c.id)) && !isAllChecked;

  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant flex-1 flex flex-col overflow-hidden soft-shadow min-h-0">
      {/* Table Header */}
      <div className="bg-surface-container-low px-md py-2 border-b border-outline-variant grid grid-cols-12 gap-sm items-center font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider shrink-0 select-none">
        <div className="col-span-1 flex items-center gap-2">
          <input
            type="checkbox"
            checked={isAllChecked}
            ref={(el) => {
              if (el) el.indeterminate = isSomeChecked;
            }}
            onChange={onCheckAllToggle}
            className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer"
          />
          <span>Case ID</span>
        </div>
        <div className="col-span-2">Case Name</div>
        <div className="col-span-1">Status</div>
        <div className="col-span-1">Priority</div>
        <div className="col-span-2">Device & Acquisition</div>
        <div className="col-span-1">Hash Status</div>
        <div className="col-span-1">Custody</div>
        <div className="col-span-1 text-center">Items</div>
        <div className="col-span-1 text-center">Modified</div>
        <div className="col-span-1 text-right">Actions</div>
      </div>
      
      {/* Table Body */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {cases.length === 0 ? (
          <div className="p-lg text-center text-on-surface-variant text-body-md">
            No active forensic cases match the current filters.
          </div>
        ) : (
          cases.map((c) => (
            <CaseRow
              key={c.id}
              caseItem={c}
              isSelected={selectedCaseId === c.id}
              isChecked={checkedCaseIds.includes(c.id)}
              onSelect={onSelectCase}
              onCheckToggle={onCheckToggle}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CaseTable;
