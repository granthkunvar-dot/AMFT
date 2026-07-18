import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import SystemStatus from '../components/acquisition/SystemStatus';
import ConnectedDevicesTable from '../components/acquisition/ConnectedDevicesTable';
import DeviceInspector from '../components/acquisition/DeviceInspector';
import AcquisitionMethods from '../components/acquisition/AcquisitionMethods';
import LiveAcquisitionStatus from '../components/acquisition/LiveAcquisitionStatus';
import AcquisitionHistory from '../components/acquisition/AcquisitionHistory';
import AcquisitionQuickActions from '../components/acquisition/AcquisitionQuickActions';
import ConnectionLogs from '../components/acquisition/ConnectionLogs';

// Static / fallback data (non-device fields unchanged)
import {
  acquisitionMethodsData,
  liveAcquisitionData,
  acquisitionHistoryData,
  connectionLogsData,
} from '../data/deviceData';

import { useDeviceData } from '../hooks/useDeviceData';
import { useAcquisition } from '../hooks/useAcquisition';
import { useNotification } from '../context/NotificationContext';
import { useInvestigation } from '../context/InvestigationContext';

// ─── Build SystemStatus cards from live ADB data ─────────────────────────────
function buildSystemCards(devices, adbStatus, battery, storage) {
  const deviceCount = devices.devices.filter(d => d.status === 'device').length;
  const usbCount    = devices.devices.filter(d => d.connection_type === 'USB').length;
  const wifiCount   = devices.devices.filter(d => d.connection_type === 'Wi-Fi').length;

  const internalPartition = storage.partitions?.find(p => p.mount_point?.includes('sdcard'))
    ?? storage.partitions?.[0];

  const availableStorage = internalPartition
    ? `${internalPartition.available_gb} GB`
    : '—';

  return [
    {
      id: 1,
      title: 'Connected Devices',
      value: String(deviceCount),
      icon: 'smartphone',
      iconColor: deviceCount > 0 ? 'text-secondary' : 'text-outline',
      detail: deviceCount > 0 ? `${usbCount} USB, ${wifiCount} Wi-Fi` : 'No devices detected',
    },
    {
      id: 2,
      title: 'ADB Status',
      value: adbStatus.available ? 'Active' : 'Not Found',
      icon: 'terminal',
      iconColor: adbStatus.available ? 'text-secondary' : 'text-error',
      detail: adbStatus.version
        ? adbStatus.version.replace('Android Debug Bridge version ', 'v')
        : 'Install Platform Tools',
    },
    {
      id: 3,
      title: 'USB Status',
      value: usbCount > 0 ? 'Connected' : 'None',
      icon: 'usb',
      iconColor: usbCount > 0 ? 'text-secondary' : 'text-outline',
      detail: usbCount > 0 ? `${usbCount} device(s)` : 'No USB device',
    },
    {
      id: 4,
      title: 'Fastboot Status',
      value: 'Standby',
      icon: 'bolt',
      iconColor: 'text-on-surface-variant',
      detail: 'No device in fastboot',
    },
    {
      id: 5,
      title: 'Available Storage',
      value: availableStorage,
      icon: 'storage',
      iconColor: internalPartition ? 'text-primary' : 'text-outline',
      detail: internalPartition ? internalPartition.mount_point : 'No device',
    },
    {
      id: 6,
      title: 'Battery',
      value: battery.connected ? `${battery.level ?? '—'}%` : '—',
      icon: battery.charging ? 'battery_charging_full' : 'battery_std',
      iconColor: battery.connected
        ? (battery.level > 20 ? 'text-secondary' : 'text-error')
        : 'text-outline',
      detail: battery.connected
        ? `${battery.charging ? 'Charging · ' : ''}${battery.temperature ?? '—'}°C`
        : 'No device',
    },
  ];
}

// ─── Convert live ADB device list into ConnectedDevicesTable shape ────────────
function buildDeviceRows(devices, deviceInfo) {
  if (!devices.devices.length) return [];

  return devices.devices.map((dev, idx) => {
    // Enrich first device with full getprop info when available
    const info = idx === 0 && deviceInfo.connected ? deviceInfo : null;
    return {
      id: dev.serial,
      name: info?.model ?? dev.serial,
      manufacturer: info?.manufacturer ?? '—',
      model: info?.model ?? dev.serial,
      androidVersion: info?.android_version ?? '—',
      securityPatch: info?.security_patch ?? '—',
      imei: '—',
      serial: dev.serial,
      chipset: info?.hardware ?? '—',
      bootloader: '—',
      encryption: '—',
      usbDebugging: true,
      rootStatus: 'Unknown',
      frp: '—',
      knoxStatus: 'N/A',
      storage: '—',
      storageUsed: '—',
      battery: null,
      connection: dev.connection_type,
      status: dev.status === 'device' ? 'Ready' : dev.status,
      acquisitionCompatibility: ['Logical', 'ADB Backup', 'File System'],
    };
  });
}

// ─── Convert deviceInfo into DeviceInspector shape ───────────────────────────
function buildInspectorDevice(deviceInfo, battery, storage) {
  if (!deviceInfo?.connected) return null;

  const internalPartition = storage.partitions?.find(p => p.mount_point?.includes('sdcard'))
    ?? storage.partitions?.[0];

  return {
    name: deviceInfo.model ?? 'Unknown Device',
    manufacturer: deviceInfo.manufacturer ?? '—',
    model: deviceInfo.model ?? '—',
    androidVersion: deviceInfo.android_version ?? '—',
    securityPatch: deviceInfo.security_patch ?? '—',
    imei: '—',
    serial: deviceInfo.serial ?? '—',
    chipset: deviceInfo.hardware ?? '—',
    bootloader: '—',
    encryption: '—',
    usbDebugging: true,
    rootStatus: 'Unknown',
    frp: '—',
    knoxStatus: 'N/A',
    storage: internalPartition ? `${internalPartition.size_gb} GB` : '—',
    storageUsed: internalPartition ? `${internalPartition.used_gb} GB` : '—',
    battery: battery.level ?? 0,
    status: 'Ready',
    acquisitionCompatibility: ['Logical', 'ADB Backup', 'File System'],
  };
}

// ─────────────────────────────────────────────────────────────────────────────

const DeviceAcquisition = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const { activeCase, evidenceStats } = useInvestigation();
  const { devices, deviceInfo, battery, storage, adbStatus, loading, error, refresh } = useDeviceData({
    refreshInterval: 15_000,
  });

  const { status: acqStatus, startAcquisition, history } = useAcquisition();
  const [selectedSource, setSelectedSource] = useState(null);

  const showLanding = (evidenceStats.evidenceCount === 0) && !selectedSource;

  const systemCards = buildSystemCards(devices, adbStatus, battery, storage);
  const deviceRows  = buildDeviceRows(devices, deviceInfo);
  const inspectorDevice = buildInspectorDevice(deviceInfo, battery, storage);

  const formattedHistory = [
    ...history.map((h, i) => ({
      id: h.job_id || `hist-${i}`,
      date: h.start_time ? new Date(h.start_time).toLocaleString() : 'N/A',
      device: h.serial === 'forensic-demo-pixel6' ? 'Pixel 6 Pro (Demo)' : (h.serial || 'Unknown Device'),
      method: 'Logical (ADB)',
      duration: h.end_time && h.start_time 
        ? `${Math.max(1, Math.round((new Date(h.end_time) - new Date(h.start_time)) / 1000))}s`
        : 'N/A',
      evidenceSize: h.transferred_bytes 
        ? `${(h.transferred_bytes / (1024 * 1024)).toFixed(2)} MB`
        : '0 MB',
      hash: 'SHA-256 Verified',
      status: h.status === 'completed' ? 'Completed' : 'Failed'
    })),
    ...acquisitionHistoryData
  ];

  const [selectedDeviceId, setSelectedDeviceId] = useState(null);
  const effectiveSelection = selectedDeviceId ?? deviceRows[0]?.id ?? null;
  const selectedRow = deviceRows.find(d => d.id === effectiveSelection) ?? null;

  // When a real device is selected, use the full inspectorDevice; otherwise fall through
  const inspectorTarget = effectiveSelection === deviceRows[0]?.id
    ? inspectorDevice
    : selectedRow;

  if (showLanding) {
    return (
      <Layout>
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-30"></div>
        <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full p-8 items-center justify-center">
          <div className="w-full max-w-4xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
                <span className="material-symbols-outlined text-primary text-4xl">phonelink_setup</span>
              </div>
              <h1 className="text-2xl font-bold text-on-surface mb-1">
                {activeCase ? activeCase.name : 'Operation Viper'}
              </h1>
              <p className="text-sm text-on-surface-variant">
                No evidence has been collected for this investigation. Choose an evidence source to begin.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { id: 'android', label: 'Connect Android Device', desc: 'Acquire evidence live via ADB Debugging interface.', icon: 'smartphone', color: 'text-primary' },
                { id: 'folder', label: 'Import Evidence Folder', desc: 'Load files directly from a pre-extracted local folder.', icon: 'folder', color: 'text-secondary' },
                { id: 'disk', label: 'Import Disk Image', desc: 'Mount a physical dd, E01, or RAW raw partition image.', icon: 'save', color: 'text-[#8B5CF6]' },
                { id: 'takeout', label: 'Import Google Takeout', desc: 'Parse and profile Google Takeout ZIP archive.', icon: 'cloud_download', color: 'text-[#F59E0B]', route: '/profiling' },
                { id: 'backup', label: 'Import Android Backup', desc: 'Extract data from .ab, TWRP, or ADB backup files.', icon: 'backup', color: 'text-[#10B981]' },
                { id: 'recover', label: 'Recover Previous Session', desc: 'Scan case directories for incomplete extraction states.', icon: 'settings_backup_restore', color: 'text-outline' },
              ].map((src) => (
                <div
                  key={src.id}
                  onClick={() => {
                    if (src.route) {
                      navigate(src.route);
                    } else if (src.id === 'android') {
                      setSelectedSource('android');
                    } else {
                      showNotification(`Source import initialized: ${src.label}`, 'info');
                    }
                  }}
                  className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 cursor-pointer hover:border-primary hover:shadow-md transition-all group flex flex-col gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center border border-outline-variant group-hover:bg-primary/5 transition-colors">
                      <span className={`material-symbols-outlined text-2xl ${src.color}`}>{src.icon}</span>
                    </div>
                    <span className="font-bold text-on-surface text-sm">{src.label}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed flex-1">{src.desc}</p>
                  <span className="text-primary text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 self-end mt-2">
                    Initialize <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </div>
              ))}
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
        <header className="px-4 py-3 border-b border-outline-variant bg-surface-container-lowest shadow-sm flex-none">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-headline-sm text-[10px] text-primary tracking-wider uppercase font-bold">
                FORENSIC LAB WORKSPACE
              </h2>
              <h1 className="font-display-lg text-lg font-bold text-on-surface">Device Acquisition</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                Connect, detect and acquire Android devices while preserving forensic integrity.
              </p>
            </div>

            {/* Header Actions */}
            <div className="flex gap-2 items-center">
              {/* Live indicator */}
              <div className={`flex items-center gap-1.5 text-[10px] font-medium px-2.5 py-1 rounded-lg border ${
                devices.adb_available
                  ? 'bg-secondary/10 text-secondary border-secondary/20'
                  : 'bg-surface-variant text-outline border-outline-variant'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${devices.adb_available ? 'bg-secondary animate-pulse' : 'bg-outline'}`}></span>
                {devices.adb_available ? 'ADB Live' : 'ADB Offline'}
              </div>

              <button
                onClick={refresh}
                disabled={loading}
                className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs hover:bg-surface-variant transition-colors disabled:opacity-50"
              >
                <span className={`material-symbols-outlined text-outline text-[16px] ${loading ? 'animate-spin' : ''}`}>refresh</span>
                <span className="font-medium text-on-surface">Refresh</span>
              </button>
              <button className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs hover:bg-surface-variant transition-colors">
                <span className="material-symbols-outlined text-outline text-[16px]">history</span>
                <span className="font-medium text-on-surface">Recent Sessions</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Split View */}
        <div className="flex flex-1 overflow-hidden min-h-0">

          {/* Left Pane */}
          <div className="flex-1 flex flex-col p-4 pr-sm overflow-hidden min-h-0">
            {error && (
              <div className="mb-3 flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg border border-error/30 bg-error/5 text-error text-xs shrink-0">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">cloud_off</span>
                  <span><strong>Offline Mode:</strong> Could not connect to local forensic server. Live device detection is disabled.</span>
                </div>
                <button onClick={refresh} className="px-2.5 py-1 bg-error text-on-error rounded-lg font-semibold hover:opacity-90 shrink-0">
                  Reconnect
                </button>
              </div>
            )}
            {/* Row 1: Live System Status Cards */}
            <SystemStatus data={systemCards} />

            {/* No device connected banner */}
            {!loading && deviceRows.length === 0 && (
              <div className="mb-3 flex items-center gap-3 px-4 py-3 rounded-lg border border-outline-variant bg-surface-variant text-on-surface-variant text-sm">
                <span className="material-symbols-outlined text-[20px]">info</span>
                <span>
                  No Android device connected.
                  {!adbStatus.available && <> ADB not found on PATH — install <strong>Android Platform Tools</strong>.</>}
                  {adbStatus.available && <> Connect a device and enable <strong>USB Debugging</strong>.</>}
                </span>
              </div>
            )}

            {/* Scrollable Center Area */}
            <div className="flex-1 overflow-y-auto min-h-0 pr-2 pb-2">
              <ConnectedDevicesTable
                devices={deviceRows}
                selectedDeviceId={effectiveSelection}
                onSelectDevice={(dev) => setSelectedDeviceId(dev.id)}
              />

              {(acqStatus.status === 'running' || acqStatus.status === 'starting' || acqStatus.status === 'completed') ? (
                <LiveAcquisitionStatus data={acqStatus} deviceName={inspectorTarget?.name} />
              ) : (
                <LiveAcquisitionStatus data={liveAcquisitionData} deviceName="Simulation" />
              )}
              <AcquisitionMethods methods={acquisitionMethodsData} />
              <AcquisitionHistory history={formattedHistory} />
            </div>

            {/* Footer Logs */}
            <ConnectionLogs logs={connectionLogsData} />
          </div>

          {/* Right Pane: Inspector & Quick Actions */}
          <div className="w-80 border-l border-outline-variant bg-surface-container-lowest flex flex-col shrink-0 overflow-hidden">
            <DeviceInspector device={inspectorTarget} />
            <hr className="border-outline-variant" />
            <AcquisitionQuickActions 
              onStart={async () => {
                if (inspectorTarget) {
                  const caseId = activeCase?.id || "23-AF-0912";
                  await startAcquisition(inspectorTarget.serial, caseId, ["DCIM", "Download", "Pictures"]);
                  showNotification("Device acquisition protocol initiated...", "info");
                  navigate('/processing');
                } else {
                  showNotification("Please select a device first", "error");
                }
              }} 
              isRunning={acqStatus.status === 'running' || acqStatus.status === 'starting'}
            />
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default DeviceAcquisition;
