import React from 'react';

const ApkInspector = ({ apkData }) => {
  if (!apkData) {
    return (
      <div className="flex-1 p-4 flex items-center justify-center">
        <span className="text-xs text-on-surface-variant">No APK loaded</span>
      </div>
    );
  }
  const { apk, risk_score } = apkData;
  const riskColor = risk_score >= 70 ? 'text-error' : risk_score >= 40 ? 'text-[#F59E0B]' : 'text-secondary';

  return (
    <div className="flex-1 p-3 overflow-y-auto">
      <div className="text-xs font-semibold text-on-surface mb-3 flex items-center gap-2">
        <span className="material-symbols-outlined text-[16px] text-primary">android</span>
        APK Inspector
      </div>
      {/* App icon placeholder */}
      <div className="flex flex-col items-center mb-4 p-3 bg-surface-container rounded-lg border border-outline-variant">
        <div className="w-14 h-14 rounded-2xl bg-surface-variant flex items-center justify-center mb-2">
          <span className="material-symbols-outlined text-4xl text-on-surface-variant">android</span>
        </div>
        <div className="text-sm font-semibold text-on-surface truncate max-w-full">{apk.label}</div>
        <div className="text-[10px] text-on-surface-variant font-mono">{apk.package_name}</div>
        <div className={`mt-1 text-xs font-bold ${riskColor}`}>Risk: {risk_score}/100</div>
      </div>

      <div className="space-y-2 text-[11px]">
        {[
          { label: 'Version', value: `${apk.version_name} (${apk.version_code})` },
          { label: 'Min SDK', value: `API ${apk.min_sdk} (Android ${apk.min_sdk >= 31 ? '12' : apk.min_sdk >= 26 ? '8' : '5+'})` },
          { label: 'Signing', value: apk.signing_status.toUpperCase() },
          { label: 'Permissions', value: `${apk.permissions.length} total` },
          { label: 'Activities', value: String(apk.activities.length) },
          { label: 'Services', value: String(apk.services.length) },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between items-center py-1.5 border-b border-outline-variant/50">
            <span className="text-on-surface-variant">{label}</span>
            <span className="font-medium text-on-surface text-right max-w-[55%] truncate">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApkInspector;
