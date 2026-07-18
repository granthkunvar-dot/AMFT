# WhatsApp Forensics on Android

## Introduction
WhatsApp remains one of the most critical evidentiary sources in modern digital investigations. Due to end-to-end encryption, interception in transit is infeasible, placing total reliance on endpoint (device-level) forensic acquisition. 

## Architecture & Storage Locations

### Android 11+ Media Migration
Due to Google's Scoped Storage requirements, WhatsApp migrated its primary media directory:
- **Legacy Path (Pre-Android 11):** `/sdcard/WhatsApp/Media/`
- **Modern Path (Android 11+):** `/storage/emulated/0/Android/media/com.whatsapp/WhatsApp/Media/`

This shift is forensically significant because it changes the target paths required for logical ADB pulls. Fortunately, `/Android/media` remains accessible without root on most standard configurations, unlike `/Android/data`.

### Database Architecture
WhatsApp data is fundamentally stored in SQLite databases located in the protected `CE` (Credential Encrypted) application sandbox.
- **Path:** `/data/data/com.whatsapp/databases/`
- **`msgstore.db`:** The core database containing chat history, sender/receiver JIDs (Jabber IDs), message statuses (read/delivered), and timestamps (UNIX epoch).
- **`wa.db`:** Contains contact information synchronized from the phone's address book.

## Crypt Databases & Backups
WhatsApp generates daily encrypted backups to the local storage, typically at 2:00 AM.
- **Path:** `/sdcard/Android/media/com.whatsapp/WhatsApp/Databases/`
- **Format:** `msgstore.db.crypt14`, `crypt15`, etc.
- **Forensic Acquisition:** To decrypt these files offline, the investigator *must* acquire the cipher key file located at `/data/data/com.whatsapp/files/key`. Because this is in the protected sandbox, obtaining the key requires root access, a physical extraction, or a downgrade attack (installing an older, vulnerable version of WhatsApp via ADB to exploit a backup vulnerability—though this is increasingly mitigated by Android).

## Deleted Media
WhatsApp features "Delete for Everyone". Forensically:
- The SQLite row in `msgstore.db` is updated; the payload is overwritten with a tombstone marker.
- However, if the media was already downloaded, examining the thumbnail caches, `Media/WhatsApp Images/` directory, or checking for file system remnants (using carving engines) can often recover the payload even if the application UI no longer displays it.

## Limitations
- **Root Requirement:** Full `msgstore.db` extraction requires a rooted device or FFS extraction.
- **Disappearing Messages:** If configured, records are actively purged from the SQLite active tree. Recovery requires aggressive WAL (Write-Ahead Log) carving before a checkpoint occurs.

## References
- Magnet Forensics: Extracting WhatsApp Data
- SANS Institute: Smartphone App Forensics
