import React from 'react';

/**
 * DashboardHeader
 * Now accepts optional `deviceInfo` prop to display live connected device info.
 * Falls back to static "Operation Viper | Pixel 6" when no device is connected.
 */
const DashboardHeader = ({ deviceInfo = null }) => {
  const connected = deviceInfo?.connected === true;
  const deviceLabel = connected
    ? `${deviceInfo.manufacturer ?? ''} ${deviceInfo.model ?? ''}`.trim() || deviceInfo.serial
    : 'Pixel 6';
  const androidLabel = connected ? `Android ${deviceInfo.android_version}` : null;

  return (
    <div className="mb-4 flex flex-col gap-4">
      <div>
        <div className="text-label-caps font-label-caps text-on-surface-variant mb-1">Active Forensic Workspace</div>
        <h1 className="text-headline-md font-headline-md font-bold text-on-surface">Forensic Command Center</h1>
        <p className="text-body-md font-body-md text-on-surface-variant">Real-time overview of forensic operations and system status</p>
      </div>

      {/* Current Investigation Banner */}
      <div className="bg-white border border-outline-variant rounded-lg p-3 soft-shadow flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-primary-container text-on-primary-container px-3 py-1 rounded-md">
            <span className="material-symbols-outlined text-[18px]">travel_explore</span>
            <span className="font-semibold text-sm">Operation Viper</span>
          </div>
          <div className="h-4 w-[1px] bg-outline-variant"></div>

          {/* Live device name */}
          <div className="flex items-center gap-2 text-sm text-on-surface">
            <span className="material-symbols-outlined text-on-surface-variant text-[18px]">smartphone</span>
            <span className="font-medium">{deviceLabel}</span>
            {androidLabel && (
              <span className="text-[10px] text-on-surface-variant bg-surface-variant px-1.5 py-0.5 rounded">
                {androidLabel}
              </span>
            )}
          </div>

          <div className="h-4 w-[1px] bg-outline-variant"></div>
          <div className="flex items-center gap-2 text-sm text-on-surface">
            <span className="material-symbols-outlined text-on-surface-variant text-[18px]">person</span>
            <span className="font-medium">John Doe</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col text-right">
            <span className="text-[10px] text-on-surface-variant uppercase font-semibold">Evidence</span>
            <span className="text-sm font-bold text-on-surface">24,563</span>
          </div>
          <div className="flex flex-col w-32">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] text-on-surface-variant uppercase font-semibold">Acquisition</span>
              <span className="text-[10px] font-bold text-primary">68%</span>
            </div>
            <div className="w-full bg-surface-variant h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[68%] rounded-full"></div>
            </div>
          </div>

          {/* Live / No Device indicator */}
          {connected ? (
            <div className="flex items-center gap-1.5 bg-secondary-container text-on-secondary-container px-2 py-1 rounded-md">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
              <span className="text-xs font-bold tracking-wider">LIVE</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 bg-surface-variant text-outline px-2 py-1 rounded-md">
              <div className="w-2 h-2 rounded-full bg-outline"></div>
              <span className="text-xs font-bold tracking-wider">NO DEVICE</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
