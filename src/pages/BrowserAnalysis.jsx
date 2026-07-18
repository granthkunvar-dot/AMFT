import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import BrowserKPIs from '../components/browser/BrowserKPIs';
import BrowserList from '../components/browser/BrowserList';
import BrowserWorkspace from '../components/browser/BrowserWorkspace';
import BrowserInspector from '../components/browser/BrowserInspector';
import BrowserQuickActions from '../components/browser/BrowserQuickActions';
import BrowserStatusBar from '../components/browser/BrowserStatusBar';
import { browserApi } from '../api/browserApi';
import { useInvestigation } from '../context/InvestigationContext';

import { kpiData, browserListData } from '../data/browserData';

const BrowserAnalysis = () => {
  const navigate = useNavigate();
  const { activeCase, evidenceStats } = useInvestigation();
  const [selectedBrowserId, setSelectedBrowserId] = useState('chrome');
  const [selectedRecordId, setSelectedRecordId] = useState(null);
  const [historyList, setHistoryList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    if (!activeCase?.id || !evidenceStats.hasChrome) {
      setHistoryList([]);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const data = await browserApi.getBrowserData();
      setHistoryList(data.history || []);
    } catch (err) {
      console.error("Failed to load browser data", err);
      setError(err.message || 'Failed to connect to browser analysis service');
      setHistoryList([]);
    } finally {
      setLoading(false);
    }
  }, [activeCase?.id, evidenceStats.hasChrome]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const selectedRecord = historyList.find((r) => r.id === selectedRecordId) || null;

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
              Could not retrieve browser database records from local forensic server. Please make sure uvicorn is running.
            </p>
            <button
              onClick={loadData}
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

  if (!loading && !evidenceStats.hasChrome) {
    return (
      <Layout>
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-30"></div>
        <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full items-center justify-center p-8">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-primary text-4xl">travel_explore</span>
            </div>
            <h2 className="text-lg font-bold text-on-surface mb-2">No browser databases detected.</h2>
            <p className="text-xs text-on-surface-variant mb-6">
              Browser history databases (e.g. Chrome Default/History) were not found or parsed during processing. Connect a device or import database files manually to proceed.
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
              <h1 className="font-display-lg text-lg font-bold text-on-surface">Browser Analysis</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                Analyze browser artifacts, history, cookies, downloads, bookmarks and web activity.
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
          <BrowserKPIs data={kpiData} />
          
          {/* 3-Pane Explorer Layout */}
          <div className="flex flex-1 overflow-hidden min-h-0 border border-outline-variant rounded-t-lg shadow-sm">
            
            {/* Left Pane: Browser Selection */}
            <BrowserList 
              browsers={browserListData} 
              selectedBrowserId={selectedBrowserId}
              onSelectBrowser={setSelectedBrowserId} 
            />
            
            {/* Center Pane: Workspace (Tabs, Table, Charts) */}
            <BrowserWorkspace 
              historyData={historyList}
              selectedRecordId={selectedRecordId}
              onSelectRecord={setSelectedRecordId} 
            />
            
            {/* Right Pane: Inspector & Actions */}
            <div className="w-80 border-l border-outline-variant bg-surface-container-lowest flex flex-col shrink-0">
              <BrowserInspector record={selectedRecord} />
              <BrowserQuickActions />
            </div>
            
          </div>
        </div>

        {/* Global Forensic Footer Status Bar */}
        <BrowserStatusBar />
      </main>
    </Layout>
  );
};

export default BrowserAnalysis;
