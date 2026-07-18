// Audit Logs Module dummy data
export const auditKpiData = [
  { id: 1, title: 'Total Events', value: '10', icon: 'history_edu', iconColor: 'text-primary', detail: 'Last 24h' },
  { id: 2, title: 'Failed', value: '1', icon: 'gpp_bad', iconColor: 'text-error', detail: 'Login failed' },
  { id: 3, title: 'Critical', value: '1', icon: 'priority_high', iconColor: 'text-error', detail: 'APK Flag' },
  { id: 4, title: 'Users', value: '3', icon: 'people', iconColor: 'text-secondary', detail: 'j.doe s.smith a.patel' },
];

export const auditLogsData = [
  { id: 1, timestamp: '2024-10-14T08:00:00Z', user: 'j.doe', action: 'DEVICE_CONNECT', module: 'Device Acquisition', caseId: '23-AF-0912', ipAddress: '127.0.0.1', status: 'success', hash: '9f86d081', severity: 'low' },
  { id: 2, timestamp: '2024-10-14T08:05:30Z', user: 'j.doe', action: 'ACQUISITION_START', module: 'Device Acquisition', caseId: '23-AF-0912', ipAddress: '127.0.0.1', status: 'success', hash: 'b94d27b9', severity: 'medium' },
  { id: 3, timestamp: '2024-10-14T10:22:14Z', user: 'j.doe', action: 'ACQUISITION_COMPLETE', module: 'Device Acquisition', caseId: '23-AF-0912', ipAddress: '127.0.0.1', status: 'success', hash: 'e3b0c442', severity: 'medium' },
  { id: 4, timestamp: '2024-10-14T10:25:00Z', user: 'a.patel', action: 'EVIDENCE_IMPORT', module: 'Evidence Explorer', caseId: '23-AF-0912', ipAddress: '192.168.1.15', status: 'success', hash: 'd41d8cd9', severity: 'low' },
  { id: 5, timestamp: '2024-10-14T11:00:00Z', user: 's.smith', action: 'BROWSER_PARSE', module: 'Browser Analysis', caseId: '23-AF-0912', ipAddress: '192.168.1.22', status: 'success', hash: '47a3f360', severity: 'low' },
  { id: 6, timestamp: '2024-10-14T13:00:00Z', user: 's.smith', action: 'LOGIN_FAILED', module: 'Auth', caseId: 'N/A', ipAddress: '192.168.1.99', status: 'failed', hash: '8973f0ea', severity: 'high' },
  { id: 7, timestamp: '2024-10-14T13:15:00Z', user: 'system', action: 'APK_FLAG', module: 'APK Analysis', caseId: '23-AF-0912', ipAddress: '127.0.0.1', status: 'warning', hash: '2c624232', severity: 'critical' },
  { id: 8, timestamp: '2024-10-14T14:00:00Z', user: 'j.doe', action: 'RECOVERY_START', module: 'Recovery Engine', caseId: '23-AF-0912', ipAddress: '127.0.0.1', status: 'success', hash: 'eccbc87e', severity: 'medium' },
  { id: 9, timestamp: '2024-10-14T16:30:00Z', user: 'j.doe', action: 'REPORT_GENERATE', module: 'Reports', caseId: '23-AF-0912', ipAddress: '127.0.0.1', status: 'success', hash: 'c4ca4238', severity: 'low' },
  { id: 10, timestamp: '2024-10-14T16:35:00Z', user: 'j.doe', action: 'EVIDENCE_EXPORT', module: 'Evidence Explorer', caseId: '23-AF-0912', ipAddress: '127.0.0.1', status: 'success', hash: '1679091c', severity: 'medium' },
];

export const auditModules = ['All', 'Auth', 'Device Acquisition', 'Evidence Explorer', 'Browser Analysis', 'APK Analysis', 'Recovery Engine', 'Reports'];
export const auditSeverities = ['All', 'low', 'medium', 'high', 'critical'];

export const auditByModuleData = [
  { name: 'Device Acquisition', value: 3, fill: '#2563eb' },
  { name: 'Evidence Explorer', value: 2, fill: '#10b981' },
  { name: 'Browser Analysis', value: 1, fill: '#f59e0b' },
  { name: 'APK Analysis', value: 1, fill: '#ef4444' },
  { name: 'Reports', value: 1, fill: '#8b5cf6' },
  { name: 'Auth', value: 1, fill: '#94a3b8' },
  { name: 'Recovery Engine', value: 1, fill: '#06b6d4' },
];
