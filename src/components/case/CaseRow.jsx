import React from 'react';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

const CaseRow = ({
  caseItem,
  isSelected,
  isChecked,
  onSelect,
  onCheckToggle
}) => {
  const isHashVerified = caseItem.hashStatus === 'Verified';
  const isCustodyIntact = caseItem.custodyChain === 'Intact';
  
  return (
    <div
      onClick={() => onSelect(caseItem)}
      className={`${
        isSelected ? 'bg-primary-fixed/20 border-l-4 border-primary' : 'border-l-4 border-transparent'
      } grid grid-cols-12 gap-sm items-center px-md py-2 border-b border-outline-variant hover:bg-surface-variant transition-colors cursor-pointer min-h-[52px]`}
    >
      <div className="col-span-1 flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={() => onCheckToggle(caseItem.id)}
          className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer"
        />
        <span className="font-code-sm text-code-sm text-primary font-medium">{caseItem.id}</span>
      </div>
      <div className="col-span-2 font-body-md text-body-md font-semibold text-on-surface truncate">
        {caseItem.name}
      </div>
      <div className="col-span-1">
        <StatusBadge status={caseItem.status} />
      </div>
      <div className="col-span-1">
        <PriorityBadge priority={caseItem.priority} />
      </div>
      <div className="col-span-2 font-body-md text-body-md text-on-surface-variant flex flex-col justify-center">
        <span className="flex items-center gap-1 font-semibold text-xs text-on-surface">
          <span className="material-symbols-outlined text-sm text-outline">{caseItem.deviceIcon}</span>
          {caseItem.device}
        </span>
        <span className="text-[10px] text-on-surface-variant/70 pl-5">{caseItem.acquisitionType}</span>
      </div>
      <div className="col-span-1 font-body-md text-body-md text-on-surface-variant flex items-center gap-1">
        <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border ${
          isHashVerified ? 'bg-secondary/10 text-secondary border-secondary/20' : 'bg-error/10 text-error border-error/20'
        }`}>
          {caseItem.hashStatus}
        </span>
      </div>
      <div className="col-span-1 font-body-md text-body-md text-on-surface-variant">
        <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border ${
          isCustodyIntact ? 'bg-secondary/10 text-secondary border-secondary/20' : 'bg-error/10 text-error border-error/20'
        }`}>
          {caseItem.custodyChain}
        </span>
      </div>
      <div className="col-span-1 font-code-sm text-code-sm text-on-surface-variant text-center">
        {caseItem.evidenceCount}
      </div>
      <div className="col-span-1 font-body-md text-body-md text-on-surface-variant text-xs text-center truncate">
        {caseItem.modified}
      </div>
      <div className="col-span-1 text-right flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
        <button className="p-1 hover:bg-surface-container rounded">
          <span className="material-symbols-outlined text-sm text-outline">more_vert</span>
        </button>
      </div>
    </div>
  );
};

export default CaseRow;
