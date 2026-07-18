// Profiling Module dummy data and fallback structures

export const profilingKpiData = [
  { id: 1, title: 'Total Events', value: '19.4k', icon: 'timeline', iconColor: 'text-primary', detail: 'Since account creation' },
  { id: 2, title: 'Locations', value: '12.4k', icon: 'location_on', iconColor: 'text-secondary', detail: 'High accuracy' },
  { id: 3, title: 'Searches', value: '3.4k', icon: 'search', iconColor: 'text-primary', detail: 'Last 30 days' },
  { id: 4, title: 'YouTube', value: '845', icon: 'play_circle', iconColor: 'text-error', detail: 'Watch history' },
  { id: 5, title: 'Contacts', value: '142', icon: 'contacts', iconColor: 'text-[#F59E0B]', detail: 'Synced' },
  { id: 6, title: 'Calendar', value: '56', icon: 'event', iconColor: 'text-[#8B5CF6]', detail: 'Upcoming & Past' },
  { id: 7, title: 'Emails', value: '2.8k', icon: 'mail', iconColor: 'text-[#06b6d4]', detail: 'Metadata only' },
  { id: 8, title: 'Export Date', value: 'Oct 15', icon: 'download', iconColor: 'text-outline', detail: '2024' },
];

export const activityHeatmapData = [
  { name: '00:00', value: 12 }, { name: '02:00', value: 4 }, { name: '04:00', value: 2 },
  { name: '06:00', value: 45 }, { name: '08:00', value: 120 }, { name: '10:00', value: 180 },
  { name: '12:00', value: 150 }, { name: '14:00', value: 170 }, { name: '16:00', value: 210 },
  { name: '18:00', value: 240 }, { name: '20:00', value: 190 }, { name: '22:00', value: 85 },
];

export const connectionGraphData = [
  { name: 'Burner Alpha', interactions: 45, fill: '#2563eb' },
  { name: 'Lawyer', interactions: 32, fill: '#10b981' },
  { name: 'Work', interactions: 28, fill: '#f59e0b' },
  { name: 'Unknown', interactions: 15, fill: '#ef4444' },
  { name: 'Family', interactions: 10, fill: '#8b5cf6' },
];

export const mockMapPoints = [
  { id: 1, x: 45, y: 30, activity: 'IN_VEHICLE' },
  { id: 2, x: 50, y: 35, activity: 'WALKING' },
  { id: 3, x: 55, y: 40, activity: 'STILL' },
  { id: 4, x: 48, y: 32, activity: 'WALKING' },
  { id: 5, x: 52, y: 38, activity: 'IN_VEHICLE' },
];
