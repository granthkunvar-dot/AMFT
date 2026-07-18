export const evidenceTreeData = [
  {
    id: 'case-root',
    name: 'Case: 2023-AF-0912',
    type: 'case',
    isOpen: true,
    children: [
      {
        id: 'img-1',
        name: 'Physical Image',
        type: 'image',
        isOpen: false,
        children: []
      },
      {
        id: 'log-1',
        name: 'Logical Acquisition',
        type: 'image',
        isOpen: true,
        children: [
          {
            id: 'storage',
            name: 'Internal Storage',
            type: 'folder',
            isOpen: true,
            children: [
              { id: 'dcim', name: 'DCIM', type: 'folder', isOpen: false, children: [] },
              { id: 'download', name: 'Download', type: 'folder', isOpen: false, children: [] },
              { id: 'docs', name: 'Documents', type: 'folder', isOpen: false, children: [] },
              { id: 'android', name: 'Android', type: 'folder', isOpen: false, children: [] },
              { id: 'wa', name: 'WhatsApp', type: 'folder', isOpen: false, children: [] },
              { id: 'tg', name: 'Telegram', type: 'folder', isOpen: false, children: [] },
              { id: 'sig', name: 'Signal', type: 'folder', isOpen: false, children: [] },
              { id: 'pic', name: 'Pictures', type: 'folder', isOpen: false, children: [] },
              { id: 'mov', name: 'Movies', type: 'folder', isOpen: false, children: [] },
              { id: 'mus', name: 'Music', type: 'folder', isOpen: false, children: [] }
            ]
          }
        ]
      },
      { id: 'db', name: 'Databases', type: 'database', isOpen: false, children: [] },
      { id: 'web', name: 'Browser', type: 'web', isOpen: false, children: [] },
      { id: 'con', name: 'Contacts', type: 'contact', isOpen: false, children: [] },
      { id: 'sms', name: 'SMS', type: 'message', isOpen: false, children: [] },
      { id: 'call', name: 'Call Logs', type: 'call', isOpen: false, children: [] },
      { id: 'apps', name: 'Installed Apps', type: 'app', isOpen: false, children: [] },
      { id: 'acc', name: 'Accounts', type: 'account', isOpen: false, children: [] },
      { id: 'loc', name: 'Locations', type: 'location', isOpen: false, children: [] },
      { id: 'del', name: 'Deleted Files', type: 'deleted', isOpen: false, children: [] },
      { id: 'rec', name: 'Recovered Files', type: 'recovered', isOpen: false, children: [] },
    ]
  }
];

export const evidenceFilesData = [
  {
    id: 'f1',
    name: 'IMG_20231024_091522.jpg',
    type: 'Image',
    ext: '.jpg',
    path: '/Internal Storage/DCIM/Camera',
    size: '4.2 MB',
    created: '2023-10-24 09:15:22',
    modified: '2023-10-24 09:15:24',
    accessed: '2023-11-01 14:20:11',
    sha256: '8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4',
    md5: '7d3a01b7a66f7f2b1d3101c5176b10a6',
    sha1: '32096c2e0eff33d844ee6d675407ace18289357d',
    status: 'Verified',
    tags: ['Evidentiary', 'Location'],
    owner: 'u0_a112',
    permissions: '-rw-rw-r--',
    mime: 'image/jpeg',
    magic: 'FF D8 FF E0',
    gps: '34.0522° N, 118.2437° W',
    hidden: false,
    encrypted: false,
    deleted: false,
    recovered: false,
    notes: 'Shows the suspect at the scene.'
  },
  {
    id: 'f2',
    name: 'msgstore.db.crypt14',
    type: 'Database',
    ext: '.crypt14',
    path: '/Internal Storage/WhatsApp/Databases',
    size: '112.5 MB',
    created: '2023-11-02 02:00:15',
    modified: '2023-11-02 02:00:15',
    accessed: '2023-11-02 08:14:02',
    sha256: 'c3ab8ff13720e8ad9047dd39466b3c8974e592c2fa383d4a3960714caef0c4f2',
    md5: '9b71d224d0b23021fa47dd39466b3c89',
    sha1: '9a31b4632db2f0b4d47dd39466b3c8974e592c2f',
    status: 'Encrypted',
    tags: ['Communication', 'Requires Keys'],
    owner: 'u0_a87',
    permissions: '-rw-------',
    mime: 'application/octet-stream',
    magic: 'Unknown',
    gps: 'N/A',
    hidden: false,
    encrypted: true,
    deleted: false,
    recovered: false,
    notes: 'WhatsApp encrypted message store.'
  },
  {
    id: 'f3',
    name: 'History',
    type: 'Database',
    ext: '',
    path: '/data/data/com.android.chrome/app_chrome/Default',
    size: '2.4 MB',
    created: '2023-01-15 10:20:00',
    modified: '2023-11-02 09:18:45',
    accessed: '2023-11-02 09:18:45',
    sha256: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
    md5: 'd41d8cd98f00b204e9800998ecf8427e',
    sha1: 'da39a3ee5e6b4b0d3255bfef95601890afd80709',
    status: 'Verified',
    tags: ['Browser', 'Timeline'],
    owner: 'u0_a12',
    permissions: '-rw-rw----',
    mime: 'application/x-sqlite3',
    magic: '53 51 4C 69',
    gps: 'N/A',
    hidden: true,
    encrypted: false,
    deleted: false,
    recovered: false,
    notes: 'SQLite database containing Chrome browsing history.'
  },
  {
    id: 'f4',
    name: 'secret_document_final_v2.pdf',
    type: 'Document',
    ext: '.pdf',
    path: '/Internal Storage/Download',
    size: '1.2 MB',
    created: '2023-10-30 14:00:00',
    modified: '2023-10-31 16:22:10',
    accessed: '2023-11-01 09:00:00',
    sha256: 'b4b147bc522828731f1a016bfa72c073429e504c55db7400d3d4b68ec9d41d24',
    md5: 'b326b5062b2f0e69046810717534cb09',
    sha1: '9c56cc51b374c3ba189210d5b6d8bf429b6f17e0',
    status: 'Recovered',
    tags: ['Financial', 'Deleted'],
    owner: 'u0_a112',
    permissions: '-rw-rw-r--',
    mime: 'application/pdf',
    magic: '25 50 44 46',
    gps: 'N/A',
    hidden: false,
    encrypted: false,
    deleted: true,
    recovered: true,
    notes: 'Recovered from unallocated space. Contains financial records.'
  }
];

export const hexData = {
  offsetStart: 0x00000000,
  bytes: [
    ['FF', 'D8', 'FF', 'E0', '00', '10', '4A', '46', '49', '46', '00', '01', '01', '00', '00', '48'],
    ['00', '48', '00', '00', 'FF', 'E1', '0F', 'FE', '45', '78', '69', '66', '00', '00', '4D', '4D'],
    ['00', '2A', '00', '00', '00', '08', '00', '0A', '01', '0F', '00', '02', '00', '00', '00', '06'],
    ['00', '00', '00', '86', '01', '10', '00', '02', '00', '00', '00', '0C', '00', '00', '00', '8C'],
    ['01', '12', '00', '03', '00', '00', '00', '01', '00', '01', '00', '00', '01', '1A', '00', '05'],
    ['00', '00', '00', '01', '00', '00', '00', '98', '01', '1B', '00', '05', '00', '00', '00', '01'],
    ['00', '00', '00', 'A0', '01', '28', '00', '03', '00', '00', '00', '01', '00', '02', '00', '00'],
    ['01', '31', '00', '02', '00', '00', '00', '0E', '00', '00', '00', 'A8', '01', '32', '00', '02']
  ]
};

export const evidenceTimelineData = [
  { id: 1, time: '2023-10-24 09:15:22', type: 'Creation', desc: 'File created on device by com.android.camera2' },
  { id: 2, time: '2023-10-24 09:15:24', type: 'Modification', desc: 'Metadata EXIF updated' },
  { id: 3, time: '2023-10-24 09:17:00', type: 'Access', desc: 'File read by com.whatsapp' },
  { id: 4, time: '2023-11-01 14:20:11', type: 'Access', desc: 'File transferred via MTP' }
];

export const statusData = {
  evidenceLoaded: '4 Items',
  currentPath: '/Internal Storage/DCIM/Camera',
  selectedFiles: 1,
  storageUsage: '4.2 MB / 116.1 MB',
  dbStatus: 'Connected',
  hashEngine: 'Idle',
  liveIndex: '100% Indexed'
};
