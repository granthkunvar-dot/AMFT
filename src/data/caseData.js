export const initialCasesData = [
  {
    id: "23-AF-0912",
    name: "Operation Viper",
    status: "Analysis", // Collection, Analysis, Reporting, Archived
    priority: "Critical", // Low, Medium, High, Critical
    device: "Pixel 6 Pro",
    deviceIcon: "smartphone",
    acquisitionType: "Physical (ADB)",
    investigator: "J. Doe",
    evidenceCount: "24.5K",
    modified: "Today, 14:30",
    hashStatus: "Verified", // Verified, Failed
    custodyChain: "Intact", // Intact, Broken
    evidenceSize: "128 GB",
    sha256: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    sha256Status: "Verified",
    md5: "098f6bcd4621d373cade4e832627b4f6",
    md5Status: "Verified",
    acquisitionMethod: "Physical ADB Sideload",
    acquisitionDuration: "02:14:35",
    storageLocation: "NAS-01:/forensics/cases/23-AF-0912",
    lastIntegrityVerification: "Today, 10:15",
    analysisProgress: 78,
    osVersion: "Android 13",
    investigationLog: [
      { id: 1, time: "18:33", title: "Report Generated", desc: "Preliminary evidence report created", investigator: "J. Doe" },
      { id: 2, time: "18:10", title: "Recovery Finished", desc: "Deleted images recovery completed", investigator: "S. Smith" },
      { id: 3, time: "17:34", title: "Browser Analysis Completed", desc: "Chrome history analyzed", investigator: "System Auto" },
      { id: 4, time: "16:57", title: "Evidence Imported", desc: "WhatsApp media bundle imported", investigator: "A. Patel" },
      { id: 5, time: "16:09", title: "Device Connected", desc: "Pixel 6 Pro connected via ADB", investigator: "J. Doe" }
    ]
  },
  {
    id: "23-AF-0911",
    name: "Insider Threat XYZ",
    status: "Analysis",
    priority: "High",
    device: "MBP 14\" (2021)",
    deviceIcon: "laptop_mac",
    acquisitionType: "Logical (Targeted)",
    investigator: "S. Smith",
    evidenceCount: "112K",
    modified: "Yesterday",
    hashStatus: "Verified",
    custodyChain: "Intact",
    evidenceSize: "512 GB",
    sha256: "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9",
    sha256Status: "Verified",
    md5: "5d41402abc4b2a76b9719d911017c592",
    md5Status: "Verified",
    acquisitionMethod: "Targeted Logical Extraction",
    acquisitionDuration: "04:32:10",
    storageLocation: "SAN-VOL2:/cases/insider_xyz",
    lastIntegrityVerification: "Yesterday, 17:40",
    analysisProgress: 45,
    osVersion: "macOS Ventura 13.4",
    investigationLog: [
      { id: 1, time: "Yesterday, 17:00", title: "Logical Acquisition Complete", desc: "User files extracted from Mac", investigator: "S. Smith" },
      { id: 2, time: "Yesterday, 14:15", title: "File Signature Check Done", desc: "Verified file signatures against database", investigator: "System Auto" }
    ]
  },
  {
    id: "23-AF-0908",
    name: "Corp Espionage A",
    status: "Collection",
    priority: "Medium",
    device: "USB Drive (64GB)",
    deviceIcon: "save",
    acquisitionType: "Physical (Direct)",
    investigator: "A. Patel",
    evidenceCount: "4,521",
    modified: "Oct 12",
    hashStatus: "Verified",
    custodyChain: "Intact",
    evidenceSize: "58.2 GB",
    sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    sha256Status: "Verified",
    md5: "d41d8cd98f00b204e9800998ecf8427e",
    md5Status: "Verified",
    acquisitionMethod: "Bit-stream Physical Image",
    acquisitionDuration: "00:45:12",
    storageLocation: "NAS-02:/imaging/cases/corp_a",
    lastIntegrityVerification: "Oct 12, 11:30",
    analysisProgress: 15,
    osVersion: "FAT32",
    investigationLog: [
      { id: 1, time: "Oct 12, 10:45", title: "USB Drive Imaged", desc: "Successful bit-stream copy of USB physical sector", investigator: "A. Patel" },
      { id: 2, time: "Oct 12, 09:10", title: "Chain of Custody Form Signed", desc: "Evidence logged into vault", investigator: "A. Patel" }
    ]
  },
  {
    id: "23-AF-0899",
    name: "HR Investigation",
    status: "Archived",
    priority: "Low",
    device: "Dell OptiPlex",
    deviceIcon: "desktop_windows",
    acquisitionType: "Logical (Active)",
    investigator: "J. Doe",
    evidenceCount: "89K",
    modified: "Sep 28",
    hashStatus: "Verified",
    custodyChain: "Intact",
    evidenceSize: "256 GB",
    sha256: "47a3f3605e54d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcdba",
    sha256Status: "Verified",
    md5: "8973f0ea2abc4b2a76b9719d911017c52",
    md5Status: "Verified",
    acquisitionMethod: "Logical File System Copy",
    acquisitionDuration: "01:20:00",
    storageLocation: "LTO-Tape:/archive/23-AF-0899",
    lastIntegrityVerification: "Sep 28, 16:50",
    analysisProgress: 100,
    osVersion: "Windows 11 Pro",
    investigationLog: [
      { id: 1, time: "Sep 28, 16:00", title: "Case Archived", desc: "Evidence moved to long-term cold tape backup", investigator: "J. Doe" },
      { id: 2, time: "Sep 25, 11:20", title: "Final Report Approved", desc: "Submitted report to HR Director", investigator: "J. Doe" }
    ]
  },
  {
    id: "23-AF-0915",
    name: "Data Exfiltration",
    status: "Reporting",
    priority: "High",
    device: "AWS S3 Bucket",
    deviceIcon: "cloud",
    acquisitionType: "Cloud (API)",
    investigator: "M. Chen",
    evidenceCount: "1.2M",
    modified: "Oct 14",
    hashStatus: "Failed",
    custodyChain: "Broken",
    evidenceSize: "1.4 TB",
    sha256: "e2b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b866",
    sha256Status: "Mismatch",
    md5: "d41d8cd98f00b204e9800998ecf8427f",
    md5Status: "Mismatch",
    acquisitionMethod: "API Cloud Dump",
    acquisitionDuration: "12:15:30",
    storageLocation: "AWS-ColdStore:/exports/data_exfil",
    lastIntegrityVerification: "Oct 14, 08:20",
    analysisProgress: 95,
    osVersion: "S3 API v2",
    investigationLog: [
      { id: 1, time: "Oct 14, 08:30", title: "Hash Check Failed", desc: "Cloud snapshot hash does not match API response signature", investigator: "System Auto" },
      { id: 2, time: "Oct 13, 20:00", title: "Cloud Evidence Downloaded", desc: "1.2M objects fetched via AWS CLI", investigator: "M. Chen" }
    ]
  }
];

export const globalTimelineActivityData = [
  { id: 1, caseId: "23-AF-0912", time: "18:33", title: "Report Generated", investigator: "J. Doe", type: "primary" },
  { id: 2, caseId: "23-AF-0911", time: "18:10", title: "Recovery Finished", investigator: "S. Smith", type: "secondary" },
  { id: 3, caseId: "23-AF-0912", time: "17:34", title: "Browser Analysis", investigator: "System Auto", type: "primary" },
  { id: 4, caseId: "23-AF-0908", time: "16:57", title: "Evidence Imported", investigator: "A. Patel", type: "tertiary" }
];
