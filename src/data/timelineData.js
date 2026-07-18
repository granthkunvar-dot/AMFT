// Timeline Module dummy data
export const timelineKpiData = [
  { id: 1, title: 'Total Events', value: '10', icon: 'event_note', iconColor: 'text-primary', detail: 'This case' },
  { id: 2, title: 'Critical', value: '1', icon: 'priority_high', iconColor: 'text-error', detail: 'APK Flag' },
  { id: 3, title: 'Modules', value: '6', icon: 'apps', iconColor: 'text-secondary', detail: 'Active' },
  { id: 4, title: 'Investigators', value: '3', icon: 'people', iconColor: 'text-primary', detail: 'J.Doe S.Smith A.Patel' },
];

export const timelineEventsData = [
  { id: 1, timestamp: '2024-10-14T08:00:00Z', title: 'Device Connected', description: 'Pixel 6 Pro connected via USB ADB', module: 'Device Acquisition', investigator: 'J. Doe', severity: 'info', caseId: '23-AF-0912', evidenceType: 'Device' },
  { id: 2, timestamp: '2024-10-14T08:05:30Z', title: 'Acquisition Started', description: 'Logical acquisition initiated for /DCIM, /Download', module: 'Device Acquisition', investigator: 'J. Doe', severity: 'info', caseId: '23-AF-0912', evidenceType: 'Acquisition' },
  { id: 3, timestamp: '2024-10-14T10:22:14Z', title: 'Acquisition Completed', description: '3,421 files acquired. SHA-256 hashes verified.', module: 'Device Acquisition', investigator: 'J. Doe', severity: 'info', caseId: '23-AF-0912', evidenceType: 'Acquisition' },
  { id: 4, timestamp: '2024-10-14T10:25:00Z', title: 'Evidence Imported', description: 'WhatsApp media bundle (1.2 GB) imported', module: 'Evidence Explorer', investigator: 'A. Patel', severity: 'info', caseId: '23-AF-0912', evidenceType: 'Media' },
  { id: 5, timestamp: '2024-10-14T11:00:00Z', title: 'Browser Analysis', description: 'Chrome history parsed: 3,284 records found', module: 'Browser Analysis', investigator: 'S. Smith', severity: 'info', caseId: '23-AF-0912', evidenceType: 'Browser' },
  { id: 6, timestamp: '2024-10-14T13:15:00Z', title: 'Suspicious App Detected', description: "APK 'System Update Service' flagged: 6 dangerous permissions", module: 'APK Analysis', investigator: 'System Auto', severity: 'critical', caseId: '23-AF-0912', evidenceType: 'Application' },
  { id: 7, timestamp: '2024-10-14T14:00:00Z', title: 'Recovery Started', description: 'File carving initiated on /DCIM unallocated space', module: 'Recovery Engine', investigator: 'J. Doe', severity: 'info', caseId: '23-AF-0912', evidenceType: 'Recovery' },
  { id: 8, timestamp: '2024-10-14T14:45:00Z', title: 'Recovery Completed', description: '402 files recovered: 398 JPEG, 4 PDF', module: 'Recovery Engine', investigator: 'J. Doe', severity: 'info', caseId: '23-AF-0912', evidenceType: 'Recovery' },
  { id: 9, timestamp: '2024-10-14T16:30:00Z', title: 'Report Generated', description: 'Preliminary forensic report PDF generated and signed', module: 'Reports', investigator: 'J. Doe', severity: 'info', caseId: '23-AF-0912', evidenceType: 'Report' },
  { id: 10, timestamp: '2024-10-14T16:33:00Z', title: 'Evidence Exported', description: 'Case package exported to NAS-01:/forensics/23-AF-0912', module: 'Evidence Explorer', investigator: 'J. Doe', severity: 'info', caseId: '23-AF-0912', evidenceType: 'Export' },
];

export const timelineModules = ['All', 'Device Acquisition', 'Evidence Explorer', 'Browser Analysis', 'APK Analysis', 'Recovery Engine', 'Reports'];
export const timelineSeverities = ['All', 'info', 'warning', 'critical'];

export const activityByHourData = [
  { hour: '08h', events: 2 }, { hour: '09h', events: 0 }, { hour: '10h', events: 2 },
  { hour: '11h', events: 1 }, { hour: '12h', events: 0 }, { hour: '13h', events: 1 },
  { hour: '14h', events: 2 }, { hour: '15h', events: 0 }, { hour: '16h', events: 2 },
];

export const eventDistributionData = [
  { name: 'Device Acquisition', value: 3, fill: '#2563eb' },
  { name: 'Evidence Explorer', value: 2, fill: '#10b981' },
  { name: 'Browser Analysis', value: 1, fill: '#f59e0b' },
  { name: 'APK Analysis', value: 1, fill: '#ef4444' },
  { name: 'Recovery Engine', value: 2, fill: '#8b5cf6' },
  { name: 'Reports', value: 1, fill: '#94a3b8' },
];

export const investigatorActivityData = [
  { name: 'J. Doe', events: 6, fill: '#2563eb' },
  { name: 'A. Patel', events: 1, fill: '#10b981' },
  { name: 'S. Smith', events: 2, fill: '#f59e0b' },
  { name: 'System Auto', events: 1, fill: '#ef4444' }
];
