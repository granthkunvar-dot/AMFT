import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CaseManagement from './pages/CaseManagement';
import DeviceAcquisition from './pages/DeviceAcquisition';
import EvidenceExplorer from './pages/EvidenceExplorer';
import BrowserAnalysis from './pages/BrowserAnalysis';
import MediaAnalysis from './pages/MediaAnalysis';
import ApkAnalysis from './pages/ApkAnalysis';
import RecoveryEngine from './pages/RecoveryEngine';
import Timeline from './pages/Timeline';
import Reports from './pages/Reports';
import AuditLogs from './pages/AuditLogs';
import Settings from './pages/Settings';
import DigitalProfiling from './pages/DigitalProfiling';
import InvestigationHub from './pages/InvestigationHub';
import EvidenceProcessing from './pages/EvidenceProcessing';

import ErrorBoundary from './components/layout/ErrorBoundary';
import { NotificationProvider } from './context/NotificationContext';
import { InvestigationProvider } from './context/InvestigationContext';

function App() {
  return (
    <ErrorBoundary>
      <NotificationProvider>
        <InvestigationProvider>
          <BrowserRouter>
            <Routes>
              {/* Default → Investigation Hub */}
              <Route path="/" element={<Navigate to="/hub" replace />} />
              <Route path="/hub" element={<InvestigationHub />} />
              <Route path="/processing" element={<EvidenceProcessing />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/cases" element={<CaseManagement />} />
              <Route path="/acquisition" element={<DeviceAcquisition />} />
              <Route path="/explorer" element={<EvidenceExplorer />} />
              <Route path="/browser" element={<BrowserAnalysis />} />
              <Route path="/media" element={<MediaAnalysis />} />
              <Route path="/apk" element={<ApkAnalysis />} />
              <Route path="/recovery" element={<RecoveryEngine />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/audit" element={<AuditLogs />} />
              <Route path="/profiling" element={<DigitalProfiling />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </BrowserRouter>
        </InvestigationProvider>
      </NotificationProvider>
    </ErrorBoundary>
  );
}

export default App;
