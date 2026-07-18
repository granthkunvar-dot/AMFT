import React, { useState, useEffect, useRef } from 'react';
import Layout from '../components/layout/Layout';
import ProfilingKPIs from '../components/profiling/ProfilingKPIs';
import ProfilingWorkspace from '../components/profiling/ProfilingWorkspace';
import ProfilingInspector from '../components/profiling/ProfilingInspector';
import { profilingApi } from '../api/profilingApi';
import { profilingKpiData } from '../data/profilingData';
import { useNotification } from '../context/NotificationContext';

import { useInvestigation } from '../context/InvestigationContext';

const DigitalProfiling = () => {
  const { activeCase, evidenceStats } = useInvestigation();
  const { showNotification } = useNotification();
  const fileInputRef = useRef(null);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await profilingApi.getProfile(activeCase?.id || '23-AF-0912');
      setProfileData(data);
    } catch (err) {
      console.error('Profiling API error:', err);
      setError('Failed to load profile data. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    try {
      setLoading(true);
      showNotification("Uploading and extracting Google Takeout ZIP...", "info");
      const data = await profilingApi.uploadTakeout(file, activeCase?.id || '23-AF-0912');
      setProfileData(data);
      showNotification("Google Takeout successfully parsed and ingested into case!", "success");
    } catch (err) {
      console.error(err);
      showNotification(err.response?.data?.detail || "Failed to parse Google Takeout ZIP archive", "error");
    } finally {
      setLoading(false);
      // Reset input value so same file can be uploaded again
      e.target.value = '';
    }
  };

  useEffect(() => { fetchData(); }, [activeCase?.id]);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  if (!loading && !evidenceStats.hasTakeout && !profileData) {
    return (
      <Layout>
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-30"></div>
        <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full items-center justify-center p-8">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".zip"
            className="hidden"
          />
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 animate-bounce">
              <span className="material-symbols-outlined text-primary text-4xl">cloud_download</span>
            </div>
            <h2 className="text-lg font-bold text-on-surface mb-2">No Google Takeout archive imported.</h2>
            <p className="text-xs text-on-surface-variant mb-6">
              Digital profiling requires a parsed Google Takeout archive ZIP to build timeline, location maps, relationship graphs, and activity heatmaps.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={handleImportClick}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-primary text-on-primary rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity shadow-sm"
              >
                <span className="material-symbols-outlined text-[16px]">upload_file</span>
                Import Google Takeout
              </button>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="fixed inset-0 pointer-events-none pattern-bg z-0" />
      <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full">
        <header className="px-4 py-3 border-b border-outline-variant bg-surface-container-lowest shadow-sm flex-none z-20">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-headline-sm text-[10px] text-primary tracking-wider uppercase font-bold">FORENSIC LAB WORKSPACE</h2>
              <h1 className="font-display-lg text-lg font-bold text-on-surface">Digital Profiling</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                Import and analyze cloud-extracted artifacts like Google Takeout archives.
              </p>
            </div>
            <div className="flex gap-2 items-center">
              {loading && <span className="text-xs text-on-surface-variant animate-pulse">Loading...</span>}
              <div className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs">
                <span className="material-symbols-outlined text-outline text-[16px]">folder_special</span>
                <span className="font-medium text-on-surface">Case: 2023-AF-0912</span>
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept=".zip" 
                onChange={handleFileChange} 
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 border border-primary bg-primary text-on-primary rounded-lg px-2.5 py-1 text-xs hover:bg-primary/90 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">upload_file</span>
                <span className="font-medium">Import Takeout</span>
              </button>
              <button onClick={fetchData} className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs hover:bg-surface-variant transition-colors">
                <span className="material-symbols-outlined text-outline text-[16px]">refresh</span>
                <span className="font-medium text-on-surface">Refresh</span>
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col overflow-hidden min-h-0 p-3 pb-0 z-10">
          <ProfilingKPIs data={profilingKpiData} />
          
          <div className="flex flex-1 overflow-hidden min-h-0 border border-outline-variant rounded-t-lg shadow-sm">
            {error ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 text-on-surface-variant bg-surface">
                <span className="material-symbols-outlined text-4xl text-error">error</span>
                <p className="text-sm">{error}</p>
                <button onClick={fetchData} className="px-4 py-2 bg-primary text-on-primary rounded-lg text-xs">Retry</button>
              </div>
            ) : (
              <>
                <ProfilingWorkspace 
                  profileData={profileData} 
                  onSelect={setSelectedItem} 
                />
                <div className="w-72 border-l border-outline-variant bg-surface-container-lowest flex flex-col shrink-0">
                  <ProfilingInspector selectedItem={selectedItem} />
                </div>
              </>
            )}
          </div>
        </div>
        
        <div className="h-6 shrink-0 border-t border-outline-variant bg-surface-container-lowest flex items-center px-4 gap-4">
          <span className="text-[9px] text-on-surface-variant font-mono">TAKEOUT ANALYZER v1.0</span>
          <span className="text-[9px] text-on-surface-variant">Ready for ZIP import</span>
        </div>
      </main>
    </Layout>
  );
};

export default DigitalProfiling;
