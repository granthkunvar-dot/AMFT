import React, { useState } from 'react';

const TABS = ['Info', 'Permissions', 'Components', 'Manifest', 'Certificate'];

const ApkWorkspace = ({ apkData }) => {
  const [activeTab, setActiveTab] = useState('Info');

  if (!apkData) {
    return (
      <div className="flex-1 flex items-center justify-center text-on-surface-variant text-sm">
        <span className="material-symbols-outlined text-3xl mr-2">android</span>
        No APK loaded. Upload an APK to begin analysis.
      </div>
    );
  }

  const { apk, dangerous_permission_count, total_permission_count, risk_score } = apkData;

  const riskColor = risk_score >= 70 ? 'text-error' : risk_score >= 40 ? 'text-[#F59E0B]' : 'text-secondary';
  const riskBg = risk_score >= 70 ? 'bg-error/10 border-error/20' : risk_score >= 40 ? 'bg-[#F59E0B]/10 border-[#F59E0B]/20' : 'bg-secondary/10 border-secondary/20';

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-surface overflow-hidden">
      {/* Tab Bar */}
      <div className="flex border-b border-outline-variant bg-surface-container-lowest shrink-0 px-3">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-xs font-medium border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'Info' && (
          <div className="space-y-4">
            {/* Risk Score Banner */}
            <div className={`flex items-center gap-4 p-4 rounded-lg border ${riskBg}`}>
              <span className={`material-symbols-outlined text-4xl ${riskColor}`}>security</span>
              <div>
                <div className={`text-2xl font-bold ${riskColor}`}>{risk_score}/100 Risk Score</div>
                <div className="text-xs text-on-surface-variant">{dangerous_permission_count} dangerous permissions out of {total_permission_count} total</div>
              </div>
            </div>
            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Package Name', value: apk.package_name },
                { label: 'App Label', value: apk.label },
                { label: 'Version Name', value: apk.version_name },
                { label: 'Version Code', value: apk.version_code },
                { label: 'Min SDK', value: `API ${apk.min_sdk}` },
                { label: 'Target SDK', value: `API ${apk.target_sdk}` },
                { label: 'SHA-256', value: apk.sha256.substring(0, 16) + '...' },
                { label: 'MD5', value: apk.md5.substring(0, 16) + '...' },
                { label: 'Signing Status', value: apk.signing_status.toUpperCase() },
                { label: 'File Size', value: `${(apk.file_size_bytes / 1024 / 1024).toFixed(1)} MB` },
              ].map(({ label, value }) => (
                <div key={label} className="bg-surface-container rounded-lg p-3 border border-outline-variant">
                  <div className="text-[10px] text-on-surface-variant mb-1">{label}</div>
                  <div className="text-xs font-mono text-on-surface truncate">{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Permissions' && (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-on-surface-variant mb-3">
              {dangerous_permission_count} DANGEROUS · {total_permission_count - dangerous_permission_count} NORMAL
            </div>
            {apk.permissions.map((perm, i) => {
              const isDangerous = perm.protection_level === 'dangerous';
              return (
                <div key={i} className={`flex items-start gap-3 p-3 rounded-lg border ${isDangerous ? 'bg-error/5 border-error/20' : 'bg-surface-container border-outline-variant'}`}>
                  <span className={`material-symbols-outlined text-[16px] mt-0.5 ${isDangerous ? 'text-error' : 'text-secondary'}`}>
                    {isDangerous ? 'dangerous' : 'check_circle'}
                  </span>
                  <div>
                    <div className="text-xs font-mono text-on-surface">{perm.name.replace('android.permission.', '')}</div>
                    <div className="text-[10px] text-on-surface-variant">{perm.description}</div>
                  </div>
                  <span className={`ml-auto text-[9px] font-semibold px-1.5 py-0.5 rounded uppercase ${isDangerous ? 'bg-error/15 text-error' : 'bg-secondary/15 text-secondary'}`}>
                    {perm.protection_level}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'Components' && (
          <div className="space-y-4">
            {[
              { label: 'Activities', items: apk.activities, icon: 'widgets' },
              { label: 'Services', items: apk.services, icon: 'miscellaneous_services' },
              { label: 'Broadcast Receivers', items: apk.receivers, icon: 'cell_tower' },
              { label: 'Content Providers', items: apk.providers, icon: 'storage' },
            ].map(({ label, items, icon }) => (
              <div key={label}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-[16px] text-primary">{icon}</span>
                  <span className="text-xs font-semibold text-on-surface">{label} ({items.length})</span>
                </div>
                {items.map((comp, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-surface-container border border-outline-variant mb-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${comp.exported ? 'bg-error' : 'bg-outline'}`} title={comp.exported ? 'Exported' : 'Internal'} />
                    <span className="text-xs font-mono text-on-surface truncate">{comp.name}</span>
                    {comp.intent_filters.length > 0 && (
                      <span className="ml-auto text-[9px] text-on-surface-variant">{comp.intent_filters[0]}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[16px] text-[#8B5CF6]">memory</span>
                <span className="text-xs font-semibold text-on-surface">Native Libraries ({apk.native_libs.length})</span>
              </div>
              {apk.native_libs.map((lib, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-[#8B5CF6]/5 border border-[#8B5CF6]/20 mb-1">
                  <span className="material-symbols-outlined text-[14px] text-[#8B5CF6]">memory</span>
                  <span className="text-xs font-mono text-on-surface">{lib}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Manifest' && (
          <div className="bg-surface-container rounded-lg border border-outline-variant p-4">
            <div className="text-[10px] text-on-surface-variant mb-2 font-mono">AndroidManifest.xml</div>
            <pre className="text-[10px] font-mono text-on-surface overflow-auto whitespace-pre-wrap leading-relaxed">
              {apk.manifest || 'Manifest not available'}
            </pre>
          </div>
        )}

        {activeTab === 'Certificate' && apk.certificate && (
          <div className="space-y-3">
            {[
              { label: 'Issuer', value: apk.certificate.issuer },
              { label: 'Subject', value: apk.certificate.subject },
              { label: 'Serial Number', value: apk.certificate.serial_number },
              { label: 'Valid From', value: apk.certificate.valid_from },
              { label: 'Valid To', value: apk.certificate.valid_to },
              { label: 'SHA-256 Fingerprint', value: apk.certificate.fingerprint_sha256 },
              { label: 'Signature Algorithm', value: apk.certificate.signature_algorithm },
            ].map(({ label, value }) => (
              <div key={label} className="bg-surface-container rounded-lg p-3 border border-outline-variant">
                <div className="text-[10px] text-on-surface-variant mb-1">{label}</div>
                <div className="text-xs font-mono text-on-surface break-all">{value}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApkWorkspace;
