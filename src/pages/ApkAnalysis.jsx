import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import ApkKPIs from '../components/apk/ApkKPIs';
import ApkWorkspace from '../components/apk/ApkWorkspace';
import ApkInspector from '../components/apk/ApkInspector';
import ApkQuickActions from '../components/apk/ApkQuickActions';
import { apkApi } from '../api/apkApi';
import { apkKpiData } from '../data/apkData';
import { useNotification } from '../context/NotificationContext';

import { useNavigate } from 'react-router-dom';
import { useInvestigation } from '../context/InvestigationContext';

const ApkAnalysis = () => {
  const navigate = useNavigate();
  const { evidenceStats } = useInvestigation();
  const { showNotification } = useNotification();
  const [apkData, setApkData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apkApi.getAnalysis();
      setApkData(data);
    } catch (err) {
      console.error('APK API error:', err);
      setError(err.message || 'Failed to fetch APK analysis');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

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
              Could not retrieve APK signature analysis records from local forensic server. Please make sure uvicorn is running.
            </p>
            <button
              onClick={fetchData}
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

  if (!loading && !evidenceStats.hasApk) {
    return (
      <Layout>
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-30"></div>
        <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full items-center justify-center p-8">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-primary text-4xl">android</span>
            </div>
            <h2 className="text-lg font-bold text-on-surface mb-2">No APK files discovered.</h2>
            <p className="text-xs text-on-surface-variant mb-6">
              Application packages (.apk files) were not detected in the extracted evidence workspace.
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

  const handleUploadAPK = async (file) => {
    try {
      setLoading(true);
      showNotification("Uploading APK file to signature engine...", "info");
      const data = await apkApi.uploadApk(file);
      setApkData(data);
      showNotification("APK decompilation and signature analysis complete!", "success");
    } catch (err) {
      console.error(err);
      showNotification(err.response?.data?.detail || "Failed to analyze APK file", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="fixed inset-0 pointer-events-none pattern-bg z-0" />
      <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full">
        <header className="px-4 py-3 border-b border-outline-variant bg-surface-container-lowest shadow-sm flex-none z-20">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-headline-sm text-[10px] text-primary tracking-wider uppercase font-bold">FORENSIC LAB WORKSPACE</h2>
              <h1 className="font-display-lg text-lg font-bold text-on-surface">APK Analysis</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                Inspect Android application packages for malicious permissions, components, and certificates.
              </p>
            </div>
            <div className="flex gap-2 items-center">
              {loading && <span className="text-xs text-on-surface-variant animate-pulse">Loading...</span>}
              <div className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs">
                <span className="material-symbols-outlined text-outline text-[16px]">folder_special</span>
                <span className="font-medium text-on-surface">Case: 2023-AF-0912</span>
              </div>
              <button onClick={fetchData} className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs hover:bg-surface-variant transition-colors">
                <span className="material-symbols-outlined text-outline text-[16px]">refresh</span>
                <span className="font-medium text-on-surface">Refresh</span>
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col overflow-hidden min-h-0 p-3 pb-0 z-10">
          <ApkKPIs data={apkKpiData} />
          <div className="flex flex-1 overflow-hidden min-h-0 border border-outline-variant rounded-t-lg shadow-sm">
            {error ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-4xl text-error">error</span>
                <p className="text-sm">{error}</p>
                <button onClick={fetchData} className="px-4 py-2 bg-primary text-on-primary rounded-lg text-xs">Retry</button>
              </div>
            ) : (
              <>
                <ApkWorkspace apkData={apkData} />
                <div className="w-72 border-l border-outline-variant bg-surface-container-lowest flex flex-col shrink-0">
                  <ApkInspector apkData={apkData} />
                  <ApkQuickActions onUpload={handleUploadAPK} />
                </div>
              </>
            )}
          </div>
        </div>
        <div className="h-6 shrink-0 border-t border-outline-variant bg-surface-container-lowest flex items-center px-4 gap-4">
          <span className="text-[9px] text-on-surface-variant font-mono">APK ANALYSIS ENGINE v1.2</span>
          <span className="text-[9px] text-on-surface-variant">Ready for apktool/aapt integration</span>
        </div>
      </main>
    </Layout>
  );
};

export default ApkAnalysis;
