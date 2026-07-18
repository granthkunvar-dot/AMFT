import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../layout/Layout';
import DashboardHeader from './DashboardHeader';
import StatCard from './StatCard';
import DeviceStorageChart from './DeviceStorageChart';
import DonutChart from './DonutChart';
import TimelineChart from './TimelineChart';
import InstalledAppsChart from './InstalledAppsChart';
import QuickActions from './QuickActions';
import ActivityFeed from './ActivityFeed';
import { dashboardApi } from '../../api/dashboardApi';
import { useDeviceData } from '../../hooks/useDeviceData';
import { useInvestigation } from '../../context/InvestigationContext';
import CaseOverviewPanel from './CaseOverviewPanel';

/**
 * Merge static dashboard KPIs with live device values.
 * When a device is connected we update: Connected Devices count,
 * and the Installed Apps value from the real package list if available.
 */
function mergeLiveKPIs(kpiData, deviceData) {
  if (!kpiData) return [];
  const { devices } = deviceData;
  const onlineCount = devices.devices.filter(d => d.status === 'device').length;

  return kpiData.map(kpi => {
    if (kpi.title === 'Connected Devices') {
      return {
        ...kpi,
        value: String(onlineCount),
        change: onlineCount > 0
          ? `${onlineCount} device${onlineCount > 1 ? 's' : ''} live`
          : 'No device connected',
        iconColor: onlineCount > 0 ? 'text-secondary' : 'text-outline',
      };
    }
    return kpi;
  });
}

const NoCaseBanner = ({ onGoToHub }) => (
  <div className="mb-4 flex items-center gap-4 bg-[#F59E0B]/10 border border-[#F59E0B]/30 rounded-xl px-5 py-3 shrink-0">
    <span className="material-symbols-outlined text-[#F59E0B] text-2xl">warning</span>
    <div className="flex-1 min-w-0">
      <div className="font-semibold text-on-surface text-sm">No Active Investigation</div>
      <div className="text-xs text-on-surface-variant">
        Dashboard is displaying global aggregate data. Select or create an investigation to scope analysis to a specific case.
      </div>
    </div>
    <button
      onClick={onGoToHub}
      className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#F59E0B] text-black font-semibold rounded-lg hover:opacity-90 transition-opacity shrink-0"
    >
      <span className="material-symbols-outlined text-[14px]">home</span>
      Open Hub
    </button>
  </div>
);

const MainDashboard = () => {
  const navigate = useNavigate();
  const { isCaseLoaded, activeCase, evidenceStats } = useInvestigation();
  const [data, setData] = useState({
    kpiData: [],
    deviceStorageData: [],
    fileTypeData: [],
    timelineActivityData: [],
    installedAppsData: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  // Live device data (polls every 15 s)
  const deviceData = useDeviceData({ refreshInterval: 15_000 });

  const fetchDashboardData = async (retryCount = 0) => {
    try {
      setLoading(true);
      setError(null);
      const result = await dashboardApi.getDashboard();
      setData(result);
    } catch (err) {
      console.error("FastAPI dashboard fetch failed:", err);
      setError(err.message || 'Failed to load dashboard data');
      if (retryCount < 3) {
        const nextDelay = Math.pow(2, retryCount) * 1000;
        setTimeout(() => {
          fetchDashboardData(retryCount + 1);
        }, nextDelay);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="flex-1 flex items-center justify-center bg-[#F8FAFC]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="flex-1 flex flex-col items-center justify-center bg-[#F8FAFC]">
          <div className="text-error mb-4">
            <span className="material-symbols-outlined text-4xl">error</span>
          </div>
          <h2 className="text-lg font-semibold mb-2">Error Loading Dashboard</h2>
          <p className="text-on-surface-variant mb-4">{error}</p>
          <button onClick={fetchDashboardData} className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition-colors">
            Retry
          </button>
        </div>
      </Layout>
    );
  }

  if (!data) return null;

  const liveKPIs = mergeLiveKPIs(data.kpiData, deviceData);

  // Show case overview with empty data when no evidence processed
  if (!evidenceStats.processingComplete && isCaseLoaded) {
    return (
      <Layout>
        <main className="flex-1 overflow-hidden bg-[#F8FAFC] flex flex-col">
          <div className="shrink-0">
            <DashboardHeader deviceInfo={deviceData.deviceInfo} activeCase={activeCase} />
          </div>
          <CaseOverviewPanel />
        </main>
      </Layout>
    );
  }

  // No case loaded at all — show no-case banner
  if (!isCaseLoaded) {
    return (
      <Layout>
        <main className="flex-1 overflow-hidden bg-[#F8FAFC] flex flex-col">
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant">folder_managed</span>
            <h2 className="text-lg font-bold text-on-surface">No Active Investigation</h2>
            <p className="text-sm text-on-surface-variant text-center max-w-xs">
              Open or create an investigation to access the forensic dashboard.
            </p>
            <button
              onClick={() => navigate('/hub')}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-[18px]">home</span>
              Go to Investigation Hub
            </button>
          </div>
        </main>
      </Layout>
    );
  }

  return (
    <Layout>
      <main className="flex-1 overflow-hidden bg-[#F8FAFC] p-4 flex flex-col">
        {/* Full analytics dashboard when evidence is processed */}

        <div className="shrink-0">
          {/* Pass live deviceInfo so header shows connected device name */}
          <DashboardHeader deviceInfo={deviceData.deviceInfo} activeCase={activeCase} />
        </div>

        <div className="grid grid-cols-4 xl:grid-cols-8 gap-4 mb-4 shrink-0">
          {liveKPIs.map((kpi) => (
            <StatCard key={kpi.id} {...kpi} />
          ))}
        </div>

        <div className="flex-1 grid grid-cols-1 xl:grid-cols-4 gap-4 min-h-0">
          <div className="xl:col-span-3 flex flex-col gap-4 min-h-0">
            <h2 className="text-headline-sm font-headline-sm font-semibold text-on-surface shrink-0">Forensic Analytics</h2>

            <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
              <DeviceStorageChart data={data.deviceStorageData} />
              <DonutChart data={data.fileTypeData} />
            </div>

            <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
              <TimelineChart data={data.timelineActivityData} />
              <InstalledAppsChart data={data.installedAppsData} />
            </div>
          </div>

          <div className="xl:col-span-1 flex flex-col gap-4 min-h-0">
            <QuickActions data={data.quickActionsData} />
            <ActivityFeed data={data.recentActivityData} />
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default MainDashboard;
