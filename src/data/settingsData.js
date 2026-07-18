// Settings Module dummy data
export const settingsTabs = [
  { id: 'general', label: 'General', icon: 'tune' },
  { id: 'appearance', label: 'Appearance', icon: 'palette' },
  { id: 'database', label: 'Database', icon: 'database' },
  { id: 'acquisition', label: 'Acquisition', icon: 'phonelink_setup' },
  { id: 'evidence', label: 'Evidence', icon: 'inventory_2' },
  { id: 'reports', label: 'Reports', icon: 'description' },
  { id: 'security', label: 'Security', icon: 'security' },
  { id: 'adb', label: 'ADB', icon: 'developer_board' },
  { id: 'about', label: 'About', icon: 'info' },
];

export const defaultSettings = {
  general: {
    language: 'English (US)',
    timezone: 'UTC',
    theme: 'Dark',
    sessionTimeoutMinutes: 60,
  },
  acquisition: {
    evidenceDirectory: './cases',
    caseDirectory: './cases',
    hashAlgorithm: 'SHA-256',
    autoHashVerification: true,
    autoBackup: false,
  },
  reports: {
    defaultTemplate: 'Standard Forensic Report',
    includeChainOfCustody: true,
    includeDigitalSignature: true,
  },
  security: {
    encryptionEnabled: true,
    auditLogging: true,
  },
  adb: {
    adbExecutablePath: 'adb',
    adbVersion: 'Not detected',
    wirelessAdbEnabled: false,
    wirelessAdbHost: '',
    wirelessAdbPort: 5555,
  },
  about: {
    appVersion: '1.2.0',
    buildDate: '2024-10-14',
    pythonVersion: '3.12.0',
    nodeVersion: '20.11.0',
    reactVersion: '18.2.0',
    fastapiVersion: '0.111.0',
  }
};
