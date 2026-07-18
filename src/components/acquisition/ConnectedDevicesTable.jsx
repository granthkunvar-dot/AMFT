import React from 'react';

const ConnectedDevicesTable = ({ devices, selectedDeviceId, onSelectDevice }) => {
  return (
    <div className="bg-surface rounded-lg border border-outline-variant flex flex-col flex-1 min-h-0 overflow-hidden mb-3">
      <div className="px-4 py-2 border-b border-outline-variant bg-surface-container-low flex justify-between items-center shrink-0">
        <h3 className="font-headline-sm text-sm font-semibold text-on-surface">Connected Devices</h3>
        <button className="text-primary hover:bg-primary/10 p-1 rounded transition-colors" title="Refresh Devices">
          <span className="material-symbols-outlined text-[18px]">refresh</span>
        </button>
      </div>
      <div className="overflow-auto flex-1 min-h-0 bg-surface">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-container-lowest sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Device</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Android</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Identifiers</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Security</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Connection</th>
              <th className="px-3 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant text-xs">
            {devices.map((device) => {
              const isSelected = selectedDeviceId === device.id;
              
              let statusColor = 'bg-surface-variant text-on-surface-variant';
              if (device.status === 'Ready') statusColor = 'bg-secondary/10 text-secondary border border-secondary/20';
              if (device.status === 'Acquiring') statusColor = 'bg-primary/10 text-primary border border-primary/20';
              if (device.status === 'Error') statusColor = 'bg-error/10 text-error border border-error/20';

              return (
                <tr 
                  key={device.id} 
                  onClick={() => onSelectDevice(device)}
                  className={`cursor-pointer transition-colors ${
                    isSelected ? 'bg-primary/5' : 'hover:bg-surface-variant/50'
                  }`}
                >
                  <td className="px-3 py-2">
                    <div className="font-medium text-on-surface">{device.name}</div>
                    <div className="text-[10px] text-on-surface-variant">{device.manufacturer} {device.model}</div>
                  </td>
                  <td className="px-3 py-2 text-on-surface-variant">
                    v{device.androidVersion}
                  </td>
                  <td className="px-3 py-2">
                    <div className="text-[10px] font-mono text-outline">SN: {device.serial}</div>
                    <div className="text-[10px] font-mono text-outline">IMEI: {device.imei}</div>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1">
                      <span className={`material-symbols-outlined text-[14px] ${device.encryption === 'Encrypted' ? 'text-secondary' : 'text-error'}`}>
                        {device.encryption === 'Encrypted' ? 'lock' : 'lock_open'}
                      </span>
                      <span className={`material-symbols-outlined text-[14px] ${device.rootStatus.includes('Rooted') ? 'text-error' : 'text-secondary'}`}>
                        {device.rootStatus.includes('Rooted') ? 'warning' : 'verified_user'}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px] text-on-surface-variant">
                        {device.connection.includes('WiFi') ? 'wifi' : 'usb'}
                      </span>
                      <span>{device.connection}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColor}`}>
                      {device.status}
                    </span>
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

export default ConnectedDevicesTable;
