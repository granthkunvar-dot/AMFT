export const kpiData = [
  { id: 1, title: 'Total Cases', value: '14', icon: 'folder', trend: 'up', change: '+2 this week', iconColor: 'text-primary' },
  { id: 2, title: 'Connected Devices', value: '3', icon: 'smartphone', trend: 'up', change: '+1 this week', iconColor: 'text-secondary' },
  { id: 3, title: 'Evidence Items', value: '24.5K', icon: 'description', trend: 'up', change: '+1.2K this week', iconColor: 'text-[#8B5CF6]' },
  { id: 4, title: 'Recovered Files', value: '8,402', icon: 'inventory_2', trend: 'up', change: '+340 this week', iconColor: 'text-[#F59E0B]' },
  { id: 5, title: 'Deleted Items', value: '1,244', icon: 'delete', trend: 'up', change: '+89 this week', iconColor: 'text-error' },
  { id: 6, title: 'Encrypted Items', value: '42', icon: 'lock', trend: 'up', change: '+5 this week', iconColor: 'text-primary' },
  { id: 7, title: 'Installed Apps', value: '146', icon: 'apps', trend: 'down', change: '9 flagged', iconColor: 'text-primary', changeColor: 'text-error' },
  { id: 8, title: 'Browser URLs', value: '3,284', icon: 'language', trend: 'up', change: '+320 this week', iconColor: 'text-secondary' },
];

export const fileTypeData = [
  { name: 'Images', value: 42, count: '3,528', fill: '#2563eb' },
  { name: 'Videos', value: 18, count: '1,512', fill: '#10b981' },
  { name: 'Docs', value: 13, count: '1,092', fill: '#f59e0b' },
  { name: 'DB Files', value: 10, count: '840', fill: '#8b5cf6' },
  { name: 'Other', value: 17, count: '1,430', fill: '#94a3b8' },
];

export const timelineActivityData = [
  { time: '00h', events: 35 },
  { time: '06h', events: 28 },
  { time: '12h', events: 20 },
  { time: '18h', events: 10 },
  { time: '24h', events: 25 },
];

export const installedAppsData = [
  { name: 'WhatsApp', icon: 'forum', percentage: 24, count: 35, width: '80%' },
  { name: 'Chrome', icon: 'public', percentage: 20, count: 29, width: '65%' },
  { name: 'Instagram', icon: 'photo_camera', percentage: 16, count: 23, width: '45%' },
  { name: 'Telegram', icon: 'send', percentage: 12, count: 17, width: '35%' },
  { name: 'YouTube', icon: 'play_circle', percentage: 8, count: 12, width: '25%' },
];

export const quickActionsData = [
  { title: 'Create New Case', icon: 'add' },
  { title: 'Connect Device', icon: 'usb' },
  { title: 'Import Backup', icon: 'cloud_download' },
  { title: 'Import Evidence Folder', icon: 'snippet_folder' },
  { title: 'Generate Report', icon: 'summarize' },
];

export const recentActivityData = [
  { id: 1, title: 'Report Generated', desc: 'Preliminary evidence report created', time: '18:33', dotColor: 'bg-primary' },
  { id: 2, title: 'Recovery Finished', desc: 'Deleted images recovery completed', time: '18:10', dotColor: 'bg-primary' },
  { id: 3, title: 'Browser Analysis Completed', desc: 'Chrome history analyzed', time: '17:34', dotColor: 'bg-primary' },
  { id: 4, title: 'Evidence Imported', desc: 'WhatsApp media bundle imported', time: '16:57', dotColor: 'bg-secondary' },
  { id: 5, title: 'Device Connected', desc: 'Pixel 6 Pro connected via ADB', time: '16:09', dotColor: 'bg-primary' },
];

export const systemStatusData = [
  { title: 'All Systems Operational' },
  { title: 'Audit Logging Active' },
  { title: 'Secure Session' },
  { title: 'Encryption Enabled' },
];

export const sidebarMenuData = [
  { title: 'Dashboard', icon: 'dashboard', active: true },
  { title: 'Case Management', icon: 'folder_managed', active: false },
  { title: 'Device Acquisition', icon: 'phonelink_setup', active: false },
  { title: 'Evidence Explorer', icon: 'database', active: false },
  { title: 'Browser Analysis', icon: 'travel_explore', active: false },
  { title: 'Media Analysis', icon: 'image_search', active: false },
  { title: 'APK Analysis', icon: 'android', active: false },
  { title: 'Digital Profiling', icon: 'cloud_download', active: false },
  { title: 'Recovery Engine', icon: 'settings_backup_restore', active: false },
  { title: 'Timeline', icon: 'timeline', active: false },
  { title: 'Reports', icon: 'description', active: false },
  { title: 'Audit Logs', icon: 'history_edu', active: false },
  { title: 'Settings', icon: 'settings', active: false },
];
