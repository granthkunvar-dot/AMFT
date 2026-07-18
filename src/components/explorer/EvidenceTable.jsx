import React from 'react';

const getFileIcon = (ext, type) => {
  if (type === 'Image') return 'image';
  if (type === 'Video') return 'movie';
  if (type === 'Audio') return 'audio_file';
  if (type === 'Document') return 'description';
  if (type === 'Database') return 'database';
  return 'draft';
};

const EvidenceTable = ({ files, selectedFileId, onSelectFile }) => {
  return (
    <div className="flex-1 min-h-0 bg-surface overflow-hidden flex flex-col">
      <div className="overflow-auto flex-1 min-h-0">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead className="bg-surface-container-lowest sticky top-0 z-10 shadow-sm border-b border-outline-variant">
            <tr>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider w-8 text-center">
                <input type="checkbox" className="rounded border-outline-variant bg-surface accent-primary" />
              </th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider cursor-pointer hover:bg-surface-variant/50">Name</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider cursor-pointer hover:bg-surface-variant/50">Type</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider cursor-pointer hover:bg-surface-variant/50">Size</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider cursor-pointer hover:bg-surface-variant/50">Path</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider cursor-pointer hover:bg-surface-variant/50">Modified</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider cursor-pointer hover:bg-surface-variant/50">SHA-256</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Status</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Tags</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/50 text-xs">
            {files.map((file) => {
              const isSelected = selectedFileId === file.id;
              
              let statusStyle = 'bg-surface-variant text-on-surface-variant';
              if (file.status === 'Verified') statusStyle = 'bg-secondary/10 text-secondary border border-secondary/20';
              if (file.status === 'Encrypted') statusStyle = 'bg-error/10 text-error border border-error/20';
              if (file.status === 'Recovered') statusStyle = 'bg-tertiary/10 text-tertiary border border-tertiary/20';

              return (
                <tr 
                  key={file.id} 
                  onClick={() => onSelectFile(file)}
                  className={`cursor-pointer transition-colors ${
                    isSelected ? 'bg-primary/5' : 'hover:bg-surface-variant/30'
                  }`}
                >
                  <td className="px-3 py-1.5 text-center" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" className="rounded border-outline-variant bg-surface accent-primary" />
                  </td>
                  <td className="px-3 py-1.5">
                    <div className="flex items-center gap-2">
                      <span className={`material-symbols-outlined text-[16px] ${
                        file.deleted ? 'text-error' : file.recovered ? 'text-secondary' : 'text-primary/70'
                      }`}>
                        {getFileIcon(file.ext, file.type)}
                      </span>
                      <span className={`font-medium ${file.deleted ? 'line-through text-error' : 'text-on-surface'}`}>
                        {file.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-1.5 text-on-surface-variant text-[10px]">{file.type}</td>
                  <td className="px-3 py-1.5 font-mono text-outline text-[10px]">{file.size}</td>
                  <td className="px-3 py-1.5 text-on-surface-variant text-[10px] truncate max-w-[150px]" title={file.path}>
                    {file.path}
                  </td>
                  <td className="px-3 py-1.5 font-mono text-outline text-[10px]">{file.modified}</td>
                  <td className="px-3 py-1.5 font-mono text-outline text-[10px] truncate max-w-[120px]" title={file.sha256}>
                    {file.sha256.substring(0, 16)}...
                  </td>
                  <td className="px-3 py-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium ${statusStyle}`}>
                      {file.status}
                    </span>
                  </td>
                  <td className="px-3 py-1.5">
                    <div className="flex gap-1">
                      {(file.tags || []).map(tag => (
                        <span key={tag} className="px-1.5 py-0.5 bg-surface-container rounded text-[9px] text-on-surface-variant border border-outline-variant">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EvidenceTable;
