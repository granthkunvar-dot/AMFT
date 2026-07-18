// Recovery Engine dummy data
export const recoveryKpiData = [
  { id: 1, title: 'Files Scanned', value: '42,811', icon: 'search', iconColor: 'text-primary', detail: 'Last scan: Today' },
  { id: 2, title: 'Recovered', value: '1,402', icon: 'inventory_2', iconColor: 'text-secondary', detail: '3.2 GB total' },
  { id: 3, title: 'Failed', value: '87', icon: 'error', iconColor: 'text-error', detail: 'Encrypted/Corrupt' },
  { id: 4, title: 'Images', value: '398', icon: 'image', iconColor: 'text-primary', detail: 'JPEG/PNG/GIF' },
  { id: 5, title: 'Videos', value: '12', icon: 'movie', iconColor: 'text-secondary', detail: 'MP4' },
  { id: 6, title: 'Documents', value: '88', icon: 'description', iconColor: 'text-[#F59E0B]', detail: 'PDF/DOCX/ZIP' },
  { id: 7, title: 'Databases', value: '4', icon: 'database', iconColor: 'text-[#8B5CF6]', detail: 'SQLite' },
  { id: 8, title: 'Elapsed', value: '04:22', icon: 'timer', iconColor: 'text-outline', detail: 'mm:ss' },
];

export const supportedSignatures = [
  { id: 'JPEG', label: 'JPEG Image', header: 'FF D8 FF', footer: 'FF D9', icon: 'image', selected: true },
  { id: 'PNG', label: 'PNG Image', header: '89 50 4E 47', footer: '49 45 4E 44', icon: 'image', selected: true },
  { id: 'GIF', label: 'GIF Image', header: '47 49 46 38', footer: '00 3B', icon: 'gif_box', selected: true },
  { id: 'MP4', label: 'MP4 Video', header: '00 00 00 18 66 74 79 70', footer: 'N/A (size-based)', icon: 'movie', selected: false },
  { id: 'PDF', label: 'PDF Document', header: '25 50 44 46 2D', footer: '0A 25 45 4F 46', icon: 'picture_as_pdf', selected: true },
  { id: 'ZIP', label: 'ZIP Archive', header: '50 4B 03 04', footer: '50 4B 05 06', icon: 'folder_zip', selected: false },
  { id: 'APK', label: 'APK Package', header: '50 4B 03 04', footer: '50 4B 05 06', icon: 'android', selected: false },
];

export const recoveredFilesData = [
  { id: 1, name: 'carved_0001.jpg', type: 'JPEG', size: 2457600, confidence: 0.99, offset: '0x00A2F000', status: 'recovered', category: 'Images' },
  { id: 2, name: 'carved_0002.jpg', type: 'JPEG', size: 1843200, confidence: 0.98, offset: '0x00B3A000', status: 'recovered', category: 'Images' },
  { id: 3, name: 'carved_0003.pdf', type: 'PDF', size: 409600, confidence: 1.0, offset: '0x00C1F000', status: 'recovered', category: 'Documents' },
  { id: 4, name: 'carved_0004.png', type: 'PNG', size: 768000, confidence: 0.95, offset: '0x00D3B000', status: 'recovered', category: 'Images' },
  { id: 5, name: 'carved_0005.gif', type: 'GIF', size: 128000, confidence: 0.87, offset: '0x00E22000', status: 'partial', category: 'Images' },
  { id: 6, name: 'msgstore_wal.db', type: 'SQLite', size: 524288, confidence: 1.0, offset: 'WAL Frame 0-18', status: 'recovered', category: 'Databases' },
  { id: 7, name: 'contacts_freelist.db', type: 'SQLite', size: 204800, confidence: 0.92, offset: 'Freelist pg 4,7', status: 'recovered', category: 'Databases' },
];

export const sqliteRecoveryData = {
  walRecords: [
    { id: 1, table: 'messages', action: 'INSERT', data: 'id=1024, text="Recovered draft message", date=1698765432' },
    { id: 2, table: 'search_history', action: 'DELETE', data: 'id=45, query="how to wipe android", date=1698760000' },
    { id: 3, table: 'contacts', action: 'UPDATE', data: 'id=88, name="Updated Name", phone="+1555..."' },
  ],
  freelistRecords: [
    { id: 1, table: 'call_log', offset: 'pg 4, cell 2', data: 'number="+1555123456", duration=234, date=1698700000' },
    { id: 2, table: 'sms', offset: 'pg 7, cell 1', data: 'body="Deleted message content", date=1698650000' },
  ],
};
