import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import EvidenceTree from '../components/explorer/EvidenceTree';
import EvidenceToolbar from '../components/explorer/EvidenceToolbar';
import EvidenceTable from '../components/explorer/EvidenceTable';
import EvidencePreviewTabs from '../components/explorer/EvidencePreviewTabs';
import EvidenceInspector from '../components/explorer/EvidenceInspector';
import ExplorerQuickActions from '../components/explorer/ExplorerQuickActions';
import ForensicStatusBar from '../components/explorer/ForensicStatusBar';
import IntegrityCenter from '../components/evidence/IntegrityCenter';

import { evidenceTreeData } from '../data/evidenceData';
import { useEvidence } from '../hooks/useEvidence';
import { useNotification } from '../context/NotificationContext';
import { useInvestigation } from '../context/InvestigationContext';

const EvidenceExplorer = () => {
  const navigate = useNavigate();
  const [selectedFileId, setSelectedFileId] = useState(null);
  const [isIntegrityOpen, setIsIntegrityOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [viewMode, setViewMode] = useState('List');
  const { showNotification } = useNotification();
  const { activeCase } = useInvestigation();
  
  const { files: liveFiles, loading, error, refresh } = useEvidence(activeCase?.id);

  const rawFilesData = liveFiles;

  // Apply filter & search
  const evidenceFilesData = rawFilesData.filter((file) => {
    // Active Category Filter
    if (activeFilter !== 'All') {
      if (activeFilter === 'Images' && file.type !== 'Image') return false;
      if (activeFilter === 'Videos' && file.type !== 'Video') return false;
      if (activeFilter === 'Documents' && file.type !== 'Document') return false;
      if (activeFilter === 'Databases' && file.type !== 'Database') return false;
      if (activeFilter === 'Deleted' && !file.deleted) return false;
      if (activeFilter === 'Recovered' && !file.recovered) return false;
      if (activeFilter === 'Encrypted' && file.status !== 'Encrypted') return false;
    }
    
    // Search Query
    if (search) {
      const q = search.toLowerCase();
      return (
        file.name.toLowerCase().includes(q) ||
        file.type.toLowerCase().includes(q) ||
        file.path.toLowerCase().includes(q) ||
        file.sha256.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const selectedFile = evidenceFilesData.find((f) => f.id === selectedFileId) || null;

  if (!loading && error) {
    return (
      <Layout>
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-30"></div>
        <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full items-center justify-center p-8">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-error/10 flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-error text-4xl">cloud_off</span>
            </div>
            <h2 className="text-lg font-bold text-on-surface mb-2">Connection Failure</h2>
            <p className="text-xs text-on-surface-variant mb-6">
              Could not retrieve case evidence files from local forensic server. Please make sure uvicorn is running.
            </p>
            <button
              onClick={refresh}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-primary text-on-primary rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity mx-auto shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">refresh</span>
              Retry Connection
            </button>
          </div>
        </main>
      </Layout>
    );
  }

  if (!loading && rawFilesData.length === 0) {
    return (
      <Layout>
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-30"></div>
        
        <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full items-center justify-center p-8">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
              <span className="material-symbols-outlined text-primary text-4xl">database</span>
            </div>
            <h2 className="text-lg font-bold text-on-surface mb-2">No evidence has been acquired.</h2>
            <p className="text-xs text-on-surface-variant mb-6">
              This case does not contain any extracted forensic filesystem evidence. Connect an Android device or select another acquisition source to continue.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => navigate('/acquisition')}
                className="flex items-center gap-1.5 px-4 py-2 bg-primary text-on-primary rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-[16px]">phonelink_setup</span>
                Connect Device
              </button>
              <button
                onClick={() => navigate('/acquisition')}
                className="flex items-center gap-1.5 px-4 py-2 border border-outline-variant bg-surface rounded-xl text-xs font-semibold hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">upload_file</span>
                Import Evidence
              </button>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Background Pattern */}
      <div className="fixed inset-0 pointer-events-none pattern-bg z-0"></div>
      
      <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full">
        {/* Header */}
        <header className="px-4 py-3 border-b border-outline-variant bg-surface-container-lowest shadow-sm flex-none z-20">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-headline-sm text-[10px] text-primary tracking-wider uppercase font-bold">
                FORENSIC LAB WORKSPACE
              </h2>
              <h1 className="font-display-lg text-lg font-bold text-on-surface">Evidence Explorer</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                Deep packet, file system, and artifact analysis environment.
              </p>
            </div>
            
            {/* Header Actions */}
            <div className="flex gap-2">
              <div className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs">
                <span className="material-symbols-outlined text-outline text-[16px]">folder_special</span>
                <span className="font-medium text-on-surface">Case: 2023-AF-0912</span>
              </div>
              <button 
                onClick={refresh}
                className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs hover:bg-surface-variant transition-colors"
                title="Refresh Live Data"
              >
                <span className={`material-symbols-outlined text-outline text-[16px] ${loading ? 'animate-spin' : ''}`}>refresh</span>
                <span className="font-medium text-on-surface">Refresh</span>
              </button>
              <button 
                onClick={() => showNotification("Opening case bookmarks manager...", "info")}
                className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs hover:bg-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined text-outline text-[16px]">bookmark</span>
                <span className="font-medium text-on-surface">Bookmarks (12)</span>
              </button>
            </div>
          </div>
        </header>

        {/* 3-Pane Explorer Layout */}
        <div className="flex flex-1 overflow-hidden min-h-0 z-10">
          
          {/* Left Pane: Tree View */}
          <EvidenceTree data={evidenceTreeData} />
          
          {/* Center Pane: File Table & Previews */}
          <div className="flex-1 flex flex-col min-w-0 bg-surface">
            <EvidenceToolbar 
              search={search}
              setSearch={setSearch}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />
            <EvidenceTable 
              files={evidenceFilesData} 
              selectedFileId={selectedFileId}
              onSelectFile={(f) => setSelectedFileId(f.id)} 
            />
            <EvidencePreviewTabs file={selectedFile} />
          </div>
          
          {/* Right Pane: Inspector & Actions */}
          <div className="w-80 border-l border-outline-variant bg-surface-container-lowest flex flex-col shrink-0">
            <EvidenceInspector file={selectedFile} />
            <ExplorerQuickActions onVerifyClick={() => setIsIntegrityOpen(true)} />
          </div>
          
        </div>

        {/* Global Forensic Footer Status Bar */}
        <ForensicStatusBar />
        
        {/* Modals */}
        <IntegrityCenter isOpen={isIntegrityOpen} onClose={() => setIsIntegrityOpen(false)} />
      </main>
    </Layout>
  );
};

export default EvidenceExplorer;
