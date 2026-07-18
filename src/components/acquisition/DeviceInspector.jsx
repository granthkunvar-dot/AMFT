import React from 'react';

const DetailRow = ({ label, value, icon, valueClass = "text-on-surface" }) => (
  <div className="flex justify-between items-center py-1 border-b border-outline-variant/30 last:border-0">
    <span className="text-on-surface-variant flex items-center gap-1">
      {icon && <span className="material-symbols-outlined text-[14px] text-outline">{icon}</span>}
      {label}
    </span>
    <span className={`font-medium ${valueClass}`}>{value}</span>
  </div>
);

const DeviceInspector = ({ device }) => {
  if (!device) {
    return (
      <div className="flex flex-col items-center justify-center text-outline p-6 text-center flex-1">
        <span className="material-symbols-outlined text-4xl mb-2">smartphone</span>
        <p>Select a device to view inspection details.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col shrink-0 overflow-y-auto flex-1">
      {/* Header section with icon and basic info */}
      <div className="p-4 border-b border-outline-variant bg-surface flex flex-col items-center text-center relative">
        <div className="w-16 h-16 bg-surface-variant rounded-full flex items-center justify-center mb-2 shadow-sm border border-outline-variant">
          <span className="material-symbols-outlined text-3xl text-primary">smartphone</span>
        </div>
        <h2 className="text-lg font-bold text-on-surface">{device.name}</h2>
        <p className="text-xs text-on-surface-variant">{device.manufacturer} {device.model}</p>
        <div className="mt-2">
           <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-secondary/10 text-secondary border border-secondary/20">
             {device.status}
           </span>
        </div>
      </div>

      <div className="p-4 space-y-4 text-xs">
        {/* Identifiers */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Identifiers</h3>
          <DetailRow label="IMEI" value={device.imei} icon="badge" valueClass="font-mono" />
          <DetailRow label="Serial Number" value={device.serial} icon="tag" valueClass="font-mono" />
        </div>

        {/* System Info */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">System</h3>
          <DetailRow label="Android Version" value={device.androidVersion} icon="android" />
          <DetailRow label="Security Patch" value={device.securityPatch} icon="security_update" />
          <DetailRow label="Chipset" value={device.chipset} icon="memory" />
        </div>

        {/* Security & Forensic Integrity */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Security & Integrity</h3>
          <DetailRow label="Bootloader" value={device.bootloader} icon="lock_open" valueClass={device.bootloader === 'Unlocked' ? 'text-error' : 'text-secondary'} />
          <DetailRow label="Encryption" value={device.encryption} icon="enhanced_encryption" valueClass={device.encryption === 'Encrypted' ? 'text-secondary' : 'text-error'} />
          <DetailRow label="Root Status" value={device.rootStatus} icon="admin_panel_settings" valueClass={device.rootStatus.includes('Rooted') ? 'text-error font-bold' : 'text-secondary'} />
          <DetailRow label="FRP" value={device.frp} icon="factory" />
          {device.knoxStatus !== 'N/A' && <DetailRow label="Knox Status" value={device.knoxStatus} icon="shield" />}
          <DetailRow label="USB Debugging" value={device.usbDebugging ? 'Enabled' : 'Disabled'} icon="bug_report" valueClass={device.usbDebugging ? 'text-secondary' : 'text-error'} />
        </div>

        {/* Hardware Status */}
        <div>
          <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Hardware</h3>
          <DetailRow label="Storage" value={`${device.storageUsed} / ${device.storage}`} icon="storage" />
          <DetailRow label="Battery" value={`${device.battery}%`} icon="battery_charging_full" valueClass={device.battery > 20 ? 'text-secondary' : 'text-error'} />
        </div>
        
        {/* Compatible Methods */}
        <div>
           <h3 className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2">Compatible Acquisitions</h3>
           <div className="flex flex-wrap gap-1">
             {device.acquisitionCompatibility.map((method, idx) => (
                <span key={idx} className="bg-surface-variant text-on-surface-variant px-1.5 py-0.5 rounded text-[9px] border border-outline-variant">
                  {method}
                </span>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceInspector;
