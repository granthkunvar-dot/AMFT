import React, { useState } from 'react';

const getIconForType = (type) => {
  switch (type) {
    case 'case': return 'folder_special';
    case 'image': return 'hard_drive';
    case 'database': return 'database';
    case 'web': return 'language';
    case 'contact': return 'contacts';
    case 'message': return 'chat';
    case 'call': return 'call';
    case 'app': return 'android';
    case 'account': return 'manage_accounts';
    case 'location': return 'location_on';
    case 'deleted': return 'delete';
    case 'recovered': return 'recycling';
    case 'folder': return 'folder';
    default: return 'folder';
  }
};

const TreeNode = ({ node, level = 0 }) => {
  const [isOpen, setIsOpen] = useState(node.isOpen || false);
  const hasChildren = node.children && node.children.length > 0;
  
  return (
    <div className="select-none">
      <div 
        className={`flex items-center gap-1.5 py-1 px-2 rounded cursor-pointer hover:bg-surface-variant/50 transition-colors ${level === 0 ? 'mt-1' : ''}`}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
        onClick={() => hasChildren && setIsOpen(!isOpen)}
      >
        <span 
          className="material-symbols-outlined text-[16px] text-outline cursor-pointer w-4 text-center"
        >
          {hasChildren ? (isOpen ? 'arrow_drop_down' : 'arrow_right') : ''}
        </span>
        
        <span className={`material-symbols-outlined text-[16px] ${
          node.type === 'deleted' ? 'text-error' : 
          node.type === 'recovered' ? 'text-secondary' : 
          'text-primary/80'
        }`}>
          {getIconForType(node.type)}
        </span>
        
        <span className={`text-xs truncate ${level === 0 ? 'font-semibold text-on-surface' : 'text-on-surface-variant'}`}>
          {node.name}
        </span>
      </div>
      
      {isOpen && hasChildren && (
        <div className="">
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

const EvidenceTree = ({ data }) => {
  return (
    <div className="w-64 border-r border-outline-variant bg-surface-container-lowest flex flex-col shrink-0 h-full overflow-hidden">
      <div className="p-3 border-b border-outline-variant bg-surface shrink-0">
        <h3 className="font-headline-sm text-sm font-semibold text-on-surface mb-2">Evidence Tree</h3>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-[16px] text-outline">search</span>
          <input 
            type="text" 
            placeholder="Filter tree..." 
            className="w-full bg-surface-container border border-outline-variant rounded-md pl-8 pr-2 py-1 text-xs text-on-surface focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {data.map((node) => (
          <TreeNode key={node.id} node={node} />
        ))}
      </div>
    </div>
  );
};

export default EvidenceTree;
