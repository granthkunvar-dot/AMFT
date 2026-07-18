import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import { settingsTabs, defaultSettings } from '../data/settingsData';
import { useNotification } from '../context/NotificationContext';

const SettingRow = ({ label, children, description }) => (
  <div className="flex items-start justify-between py-3 border-b border-outline-variant/60">
    <div className="flex-1 mr-4">
      <div className="text-xs font-medium text-on-surface">{label}</div>
      {description && <div className="text-[10px] text-on-surface-variant mt-0.5">{description}</div>}
    </div>
    <div className="shrink-0">{children}</div>
  </div>
);

const Toggle = ({ checked, onChange }) => (
  <button onClick={onChange}
    className={`relative w-9 h-5 rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-surface-variant border border-outline-variant'}`}>
    <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${checked ? 'translate-x-4' : 'translate-x-0'}`} />
  </button>
);

const Settings = () => {
  const { showNotification } = useNotification();
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  const handleToggle = (section, key) => {
    setSettings((prev) => ({
      ...prev,
      [section]: { ...prev[section], [key]: !prev[section][key] }
    }));
  };

  const handleSave = () => {
    setSaved(true);
    showNotification("Settings saved successfully", "success");
    setTimeout(() => setSaved(false), 2000);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div>
            <SettingRow label="Language" description="Interface display language"><span className="px-3 py-1.5 border border-outline-variant rounded-lg text-xs bg-surface">{settings.general.language}</span></SettingRow>
            <SettingRow label="Timezone" description="Used for timestamp display in reports"><span className="px-3 py-1.5 border border-outline-variant rounded-lg text-xs bg-surface">{settings.general.timezone}</span></SettingRow>
            <SettingRow label="Theme" description="Application color theme"><span className="px-3 py-1.5 border border-outline-variant rounded-lg text-xs bg-surface">{settings.general.theme}</span></SettingRow>
            <SettingRow label="Session Timeout" description="Auto-logout after inactivity (minutes)"><span className="px-3 py-1.5 border border-outline-variant rounded-lg text-xs bg-surface">{settings.general.sessionTimeoutMinutes} min</span></SettingRow>
          </div>
        );
      case 'acquisition':
        return (
          <div>
            <SettingRow label="Evidence Directory" description="Default folder for acquired evidence"><span className="px-3 py-1.5 border border-outline-variant rounded-lg text-xs font-mono bg-surface">{settings.acquisition.evidenceDirectory}</span></SettingRow>
            <SettingRow label="Hash Algorithm" description="Algorithm used for file integrity verification"><span className="px-3 py-1.5 border border-outline-variant rounded-lg text-xs bg-surface">{settings.acquisition.hashAlgorithm}</span></SettingRow>
            <SettingRow label="Auto Hash Verification" description="Verify hashes automatically after acquisition"><Toggle checked={settings.acquisition.autoHashVerification} onChange={() => handleToggle('acquisition', 'autoHashVerification')} /></SettingRow>
            <SettingRow label="Auto Backup" description="Automatically backup new cases to secondary storage"><Toggle checked={settings.acquisition.autoBackup} onChange={() => handleToggle('acquisition', 'autoBackup')} /></SettingRow>
          </div>
        );
      case 'reports':
        return (
          <div>
            <SettingRow label="Default Template" description="Template used when generating a new report"><span className="px-3 py-1.5 border border-outline-variant rounded-lg text-xs bg-surface">{settings.reports.defaultTemplate}</span></SettingRow>
            <SettingRow label="Include Chain of Custody" description="Append chain of custody table to every report"><Toggle checked={settings.reports.includeChainOfCustody} onChange={() => handleToggle('reports', 'includeChainOfCustody')} /></SettingRow>
            <SettingRow label="Include Digital Signature" description="Seal reports with a SHA-256 integrity hash"><Toggle checked={settings.reports.includeDigitalSignature} onChange={() => handleToggle('reports', 'includeDigitalSignature')} /></SettingRow>
          </div>
        );
      case 'security':
        return (
          <div>
            <SettingRow label="Encryption Enabled" description="Encrypt all stored evidence on disk"><Toggle checked={settings.security.encryptionEnabled} onChange={() => handleToggle('security', 'encryptionEnabled')} /></SettingRow>
            <SettingRow label="Audit Logging" description="Log all user actions to the immutable audit trail"><Toggle checked={settings.security.auditLogging} onChange={() => handleToggle('security', 'auditLogging')} /></SettingRow>
          </div>
        );
      case 'adb':
        return (
          <div>
            <SettingRow label="ADB Executable Path" description="Path to the adb binary on your system"><span className="px-3 py-1.5 border border-outline-variant rounded-lg text-xs font-mono bg-surface">{settings.adb.adbExecutablePath}</span></SettingRow>
            <SettingRow label="ADB Version" description="Detected version of the ADB binary"><span className="px-3 py-1.5 border border-outline-variant rounded-lg text-xs bg-surface text-on-surface-variant">{settings.adb.adbVersion}</span></SettingRow>
            <SettingRow label="Wireless ADB" description="Enable TCP/IP ADB connections over Wi-Fi"><Toggle checked={settings.adb.wirelessAdbEnabled} onChange={() => handleToggle('adb', 'wirelessAdbEnabled')} /></SettingRow>
            <SettingRow label="Wireless Host" description="Target device IP for wireless ADB"><span className="px-3 py-1.5 border border-outline-variant rounded-lg text-xs font-mono bg-surface">{settings.adb.wirelessAdbHost || 'Not set'}</span></SettingRow>
            <div className="mt-4">
              <button 
                onClick={() => showNotification("Testing ADB connection... Device Pixel 6 Pro online", "success")}
                className="flex items-center gap-2 px-4 py-2 bg-surface border border-outline-variant rounded-lg text-xs hover:bg-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-primary">cable</span>
                Test ADB Connection
              </button>
            </div>
          </div>
        );
      case 'about':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <span className="material-symbols-outlined text-4xl text-primary">shield</span>
              <div>
                <div className="text-sm font-bold text-on-surface">Advanced Mobile Forensic Tool</div>
                <div className="text-xs text-on-surface-variant">AMFT v{settings.about.appVersion}</div>
                <div className="text-[10px] text-on-surface-variant">Built: {settings.about.buildDate}</div>
              </div>
            </div>
            {[
              { label: 'Python', value: settings.about.pythonVersion },
              { label: 'Node.js', value: settings.about.nodeVersion },
              { label: 'React', value: settings.about.reactVersion },
              { label: 'FastAPI', value: settings.about.fastapiVersion },
            ].map(({ label, value }) => (
              <SettingRow key={label} label={label}><span className="text-xs font-mono text-on-surface-variant">{value}</span></SettingRow>
            ))}
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center h-32 text-on-surface-variant">
            <span className="material-symbols-outlined text-3xl mb-2">settings</span>
            <span className="text-xs">Settings for this section coming soon.</span>
          </div>
        );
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
              <h1 className="font-display-lg text-lg font-bold text-on-surface">Settings</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                Configure the AMFT application, acquisition parameters, and security policies.
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={handleSave} className="flex items-center gap-1.5 bg-primary text-on-primary rounded-lg px-3 py-1.5 text-xs font-semibold hover:bg-primary/90 transition-colors">
                <span className="material-symbols-outlined text-[16px]">save</span>
                Save Changes
              </button>
              {saved && <span className="flex items-center gap-1 text-xs text-secondary"><span className="material-symbols-outlined text-[14px]">check_circle</span>Saved</span>}
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden min-h-0">
          {/* Tab sidebar */}
          <div className="w-48 border-r border-outline-variant bg-surface-container-lowest flex flex-col py-2 shrink-0">
            {settingsTabs.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 text-xs transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-container text-on-primary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-variant'
                }`}>
                <span className="material-symbols-outlined text-[16px]" style={activeTab === tab.id ? { fontVariationSettings: "'FILL' 1" } : {}}>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-semibold text-on-surface mb-4">{settingsTabs.find((t) => t.id === activeTab)?.label || 'Settings'}</h2>
              {renderContent()}
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default Settings;
