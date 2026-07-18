// Reports Module dummy data
export const reportsKpiData = [
  { id: 1, title: 'Reports Generated', value: '12', icon: 'description', iconColor: 'text-primary', detail: 'This case' },
  { id: 2, title: 'Verified', value: '12', icon: 'verified', iconColor: 'text-secondary', detail: 'SHA-256 sealed' },
  { id: 3, title: 'Pending', value: '1', icon: 'hourglass_empty', iconColor: 'text-[#F59E0B]', detail: 'Draft' },
  { id: 4, title: 'Last Generated', value: 'Today', icon: 'schedule', iconColor: 'text-outline', detail: '16:30 UTC' },
];

export const reportTemplates = [
  { id: 'standard', label: 'Standard Forensic Report', description: 'Complete evidence summary with hashes and timeline', icon: 'article' },
  { id: 'browser', label: 'Browser Activity Report', description: 'Focused on browsing history, cookies, downloads', icon: 'travel_explore' },
  { id: 'media', label: 'Media Evidence Report', description: 'Gallery of recovered images and video metadata', icon: 'image_search' },
  { id: 'recovery', label: 'Recovery Summary Report', description: 'Details all carved and recovered artifacts', icon: 'settings_backup_restore' },
  { id: 'chain', label: 'Chain of Custody Only', description: 'Minimal report for legal submission', icon: 'account_tree' },
];

export const reportHistoryData = [
  { id: 'RPT-001', name: 'Operation Viper - Full Report', template: 'Standard Forensic Report', format: 'HTML', generatedAt: 'Today 16:30', investigator: 'J. Doe', hash: '9f86d081884c7d65', status: 'verified' },
  { id: 'RPT-002', name: 'Browser Summary - Chrome', template: 'Browser Activity Report', format: 'JSON', generatedAt: 'Today 11:15', investigator: 'S. Smith', hash: 'b94d27b9934d3e08', status: 'verified' },
  { id: 'RPT-003', name: 'Recovery Summary', template: 'Recovery Summary Report', format: 'HTML', generatedAt: 'Today 15:00', investigator: 'J. Doe', hash: 'e3b0c44298fc1c14', status: 'verified' },
  { id: 'RPT-004', name: 'Chain of Custody', template: 'Chain of Custody Only', format: 'HTML', generatedAt: 'Yesterday 17:40', investigator: 'S. Smith', hash: 'a4c2b5d891e3f706', status: 'verified' },
];

export const chainOfCustodyData = [
  { id: 1, timestamp: '2024-10-14T08:00:00Z', action: 'Evidence Received', handler: 'J. Doe', notes: 'Device received in original packaging. Sealed.' },
  { id: 2, timestamp: '2024-10-14T08:05:00Z', action: 'Acquisition Started', handler: 'J. Doe', notes: 'ADB logical acquisition initiated.' },
  { id: 3, timestamp: '2024-10-14T10:22:00Z', action: 'Acquisition Completed', handler: 'J. Doe', notes: 'All files acquired, hashes verified.' },
  { id: 4, timestamp: '2024-10-14T16:30:00Z', action: 'Report Generated', handler: 'J. Doe', notes: 'Preliminary report signed and sealed.' },
];
