import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import MediaKPIs from '../components/media/MediaKPIs';
import MediaFilters from '../components/media/MediaFilters';
import MediaGallery from '../components/media/MediaGallery';
import MediaPreviewTabs from '../components/media/MediaPreviewTabs';
import MediaInspector from '../components/media/MediaInspector';
import MediaQuickActions from '../components/media/MediaQuickActions';
import MediaStatusBar from '../components/media/MediaStatusBar';

import { useNavigate } from 'react-router-dom';
import { useInvestigation } from '../context/InvestigationContext';
import { kpiData, filterCategories, galleryData } from '../data/mediaData';

const MediaAnalysis = () => {
  const navigate = useNavigate();
  const { evidenceStats } = useInvestigation();
  const [selectedMediaId, setSelectedMediaId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');

  if (!evidenceStats.hasMedia) {
    return (
      <Layout>
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-30"></div>
        <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full items-center justify-center p-8">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-primary text-4xl">image_search</span>
            </div>
            <h2 className="text-lg font-bold text-on-surface mb-2">No media files available.</h2>
            <p className="text-xs text-on-surface-variant mb-6">
              No images, videos, or audio recordings were extracted from this case during acquisition.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => navigate('/acquisition')}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-primary text-on-primary rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity shadow-sm"
              >
                <span className="material-symbols-outlined text-[16px]">phonelink_setup</span>
                Run Acquisition
              </button>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  // Filter galleryData
  const filteredGallery = galleryData.filter((item) => {
    // Category Filter
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'images' && item.type !== 'image') return false;
      if (selectedCategory === 'videos' && item.type !== 'video') return false;
      if (selectedCategory === 'audio' && item.type !== 'audio') return false;
      if (selectedCategory === 'documents' && item.type !== 'document') return false;
      if (selectedCategory === 'gps' && !item.hasGps) return false;
      if (selectedCategory === 'exif' && !item.hasExif) return false;
      if (selectedCategory === 'deleted' && !item.deleted) return false;
    }

    // Search query
    if (search) {
      const q = search.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        (item.camera && item.camera.toLowerCase().includes(q))
      );
    }

    return true;
  });

  const selectedItem = galleryData.find((m) => m.id === selectedMediaId) || null;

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
              <h1 className="font-display-lg text-lg font-bold text-on-surface">Media Analysis</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                Analyze photographs, videos, audio recordings and metadata recovered from the device.
              </p>
            </div>
            
            {/* Header Actions */}
            <div className="flex gap-2">
              <div className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs">
                <span className="material-symbols-outlined text-outline text-[16px]">folder_special</span>
                <span className="font-medium text-on-surface">Case: 2023-AF-0912</span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col overflow-hidden min-h-0 p-3 pb-0 z-10">
          {/* Top KPIs */}
          <MediaKPIs data={kpiData} />
          
          {/* 3-Pane Explorer Layout */}
          <div className="flex flex-1 overflow-hidden min-h-0 border border-outline-variant rounded-t-lg shadow-sm">
            
            {/* Left Pane: Media Filters */}
            <MediaFilters 
              categories={filterCategories} 
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              search={search}
              setSearch={setSearch}
            />
            
            {/* Center Pane: Workspace (Gallery, Preview/EXIF) */}
            <div className="flex-1 flex flex-col min-w-0 bg-surface">
              <MediaGallery 
                data={filteredGallery}
                selectedMediaId={selectedMediaId}
                onSelectMedia={setSelectedMediaId}
              />
              <MediaPreviewTabs item={selectedItem} />
            </div>
            
            {/* Right Pane: Inspector & Actions */}
            <div className="w-80 border-l border-outline-variant bg-surface-container-lowest flex flex-col shrink-0">
              <MediaInspector item={selectedItem} />
              <MediaQuickActions />
            </div>
            
          </div>
        </div>

        {/* Global Forensic Footer Status Bar */}
        <MediaStatusBar />
      </main>
    </Layout>
  );
};

export default MediaAnalysis;
