export const kpiData = [
  { id: 1, title: 'Total History', value: '45.2K', icon: 'history', iconColor: 'text-primary', detail: '+12.4K today' },
  { id: 2, title: 'Unique Domains', value: '3,842', icon: 'public', iconColor: 'text-secondary', detail: '34 Suspicious' },
  { id: 3, title: 'Downloads', value: '842', icon: 'download', iconColor: 'text-tertiary', detail: '12 APKs' },
  { id: 4, title: 'Bookmarks', value: '156', icon: 'bookmark', iconColor: 'text-primary', detail: 'Across 3 browsers' },
  { id: 5, title: 'Cookies', value: '12.8K', icon: 'cookie', iconColor: 'text-secondary', detail: '8.4K Active' },
  { id: 6, title: 'Saved Passwords', value: '42', icon: 'password', iconColor: 'text-error', detail: '24 Encrypted' },
  { id: 7, title: 'Autofill Records', value: '312', icon: 'edit_document', iconColor: 'text-primary', detail: '14 Cards' },
  { id: 8, title: 'Search Queries', value: '4,521', icon: 'search', iconColor: 'text-tertiary', detail: 'Google mostly' },
];

export const browserListData = [
  { id: 'chrome', name: 'Google Chrome', version: '118.0.5993.86', profile: 'Default', icon: 'public', artifacts: '34.2K', health: 'Healthy' },
  { id: 'firefox', name: 'Mozilla Firefox', version: '119.0', profile: '8x4j9k.default', icon: 'travel_explore', artifacts: '8.5K', health: 'Healthy' },
  { id: 'edge', name: 'Microsoft Edge', version: '118.0.2088.76', profile: 'Profile 1', icon: 'explore', artifacts: '1.2K', health: 'Corrupted DB' },
  { id: 'samsung', name: 'Samsung Internet', version: '23.0.0.47', profile: 'Default', icon: 'language', artifacts: '14.5K', health: 'Healthy' },
  { id: 'brave', name: 'Brave Browser', version: '1.60.110', profile: 'Default', icon: 'shield', artifacts: '842', health: 'Encrypted' },
];

export const historyData = [
  { 
    id: 1, 
    timestamp: '2023-11-02 08:32:14', 
    url: 'https://www.google.com/search?q=how+to+wipe+android+phone', 
    title: 'how to wipe android phone - Google Search', 
    domain: 'google.com', 
    visitCount: 1, 
    transition: 'Typed', 
    source: 'Chrome', 
    profile: 'Default', 
    deleted: false, 
    recovered: false,
    sqliteId: '45218',
    dbSource: 'History.sqlite',
    sha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    chainOfCustody: 'Extracted 2023-11-03 by Physical Analyzer'
  },
  { 
    id: 2, 
    timestamp: '2023-11-02 08:34:22', 
    url: 'https://github.com/magisk', 
    title: 'GitHub - topjohnwu/Magisk', 
    domain: 'github.com', 
    visitCount: 4, 
    transition: 'Link', 
    source: 'Chrome', 
    profile: 'Default', 
    deleted: false, 
    recovered: false,
    sqliteId: '45219',
    dbSource: 'History.sqlite',
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    chainOfCustody: 'Extracted 2023-11-03 by Physical Analyzer'
  },
  { 
    id: 3, 
    timestamp: '2023-11-02 08:35:10', 
    url: 'https://web.telegram.org/a/', 
    title: 'Telegram Web', 
    domain: 'web.telegram.org', 
    visitCount: 112, 
    transition: 'Bookmark', 
    source: 'Chrome', 
    profile: 'Default', 
    deleted: true, 
    recovered: true,
    sqliteId: '45220',
    dbSource: 'History.sqlite (Unallocated)',
    sha256: '47a3f3b9c8b7f8e12a0d9e8f7c6b5a4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b',
    chainOfCustody: 'Carved 2023-11-04 from pagefile'
  },
  { 
    id: 4, 
    timestamp: '2023-11-01 22:14:05', 
    url: 'http://192.168.1.1/admin', 
    title: 'Router Configuration', 
    domain: '192.168.1.1', 
    visitCount: 2, 
    transition: 'Typed', 
    source: 'Firefox', 
    profile: '8x4j9k', 
    deleted: false, 
    recovered: false,
    sqliteId: '842',
    dbSource: 'places.sqlite',
    sha256: 'b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9',
    chainOfCustody: 'Extracted 2023-11-03 by Physical Analyzer'
  },
];

export const analyticsData = {
  topDomains: [
    { name: 'google.com', value: 4500, fill: '#2563eb' },
    { name: 'youtube.com', value: 3200, fill: '#dc2626' },
    { name: 'facebook.com', value: 2800, fill: '#3b5998' },
    { name: 'whatsapp.com', value: 1500, fill: '#10b981' },
    { name: 'github.com', value: 800, fill: '#111827' },
  ],
  activeHours: [
    { hour: '00', visits: 120 }, { hour: '03', visits: 45 }, 
    { hour: '06', visits: 350 }, { hour: '09', visits: 850 }, 
    { hour: '12', visits: 1200 }, { hour: '15', visits: 950 }, 
    { hour: '18', visits: 1400 }, { hour: '21', visits: 1800 }
  ],
  browserUsage: [
    { name: 'Chrome', usage: 72 },
    { name: 'Samsung', usage: 18 },
    { name: 'Firefox', usage: 6 },
    { name: 'Edge', usage: 3 },
    { name: 'Brave', usage: 1 },
  ]
};

export const timelineData = [
  { id: 1, time: '08:32', desc: 'Visited google.com (Searched: how to wipe android phone)' },
  { id: 2, time: '08:34', desc: 'Visited github.com (topjohnwu/Magisk)' },
  { id: 3, time: '08:35', desc: 'Downloaded APK (Magisk-v26.3.apk)' },
  { id: 4, time: '08:41', desc: 'Visited web.telegram.org' },
  { id: 5, time: '08:43', desc: 'Chrome Application Closed' },
];

export const statusData = {
  selectedBrowser: 'Google Chrome',
  sqliteStatus: 'Database Mounted (Read-Only)',
  recoveredRecords: '1,244',
  deletedRecords: '8,402',
  hashEngine: 'SHA-256 Active',
  dbIntegrity: 'Verified PASS',
  indexedRecords: '45,210',
};
