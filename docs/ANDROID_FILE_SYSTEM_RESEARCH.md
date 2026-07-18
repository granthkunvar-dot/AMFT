# Android File System Forensics

## Introduction
Modern Android digital forensics has evolved significantly from the early days of simple physical block acquisitions. The transition from Full Disk Encryption (FDE) to File-Based Encryption (FBE) and the enforcement of Scoped Storage (Android 10+) means forensic examiners must possess a deep understanding of logical access, mount points, and application sandboxes.

## Architecture

### Partitions & Mount Points
| Mount Point | Purpose | Forensic Importance | Accessibility |
| :--- | :--- | :--- | :--- |
| `/data` | User Data Partition | Contains all installed app data, databases (SQLite), caches, and user settings. | **Root required**. Only accessible via physical/advanced logical extraction. |
| `/storage/emulated/0` | Internal Shared Storage | The primary user-facing storage. Aliased to `/sdcard`. | Accessible via MTP/ADB without root, subject to Scoped Storage limits. |
| `/Android/data` | App-Specific Directories | Contains sandboxed app data stored on the "external" volume. | Highly restricted on Android 11+. Cannot be accessed via standard File Managers without specialized API usage. |
| `/Android/media` | App Media | Used by apps like WhatsApp to store shared media while keeping it somewhat isolated. | Accessible via standard file browsers, heavily analyzed for media carving. |

### Scoped Storage (Android 10+)
Prior to Android 10, apps with `READ_EXTERNAL_STORAGE` could traverse the entire `/sdcard/`. Scoped Storage restricts apps to their own isolated directories (`/Android/data/<package_name>`) and dedicated media collections (`/DCIM`, `/Pictures`, `/Downloads`).
- **Limitation:** A forensic tool deployed as a standard app cannot pull an arbitrary third-party application's data folder without root or specific exploit vectors.
- **Acquisition Method:** Logical acquisitions rely on `adb backup` (deprecated but sometimes viable on older Androids), Content Provider queries, or Full File System (FFS) extractions via exploit.

## Encryption Standards

### FBE (File Based Encryption)
Introduced in Android 7 and mandatory since Android 10. FBE encrypts files individually with different keys.
- **CE (Credential Encrypted):** Storage unlocked *only* after the user enters their PIN/Password. Contains sensitive databases (e.g., Signal messages, banking).
- **DE (Device Encrypted):** Storage available immediately upon boot (before user unlocks). Contains alarms, basic phone state, and some push notification tokens.

### SELinux
Security-Enhanced Linux runs in "Enforcing" mode on all modern Androids. It applies Mandatory Access Control (MAC), meaning even the `root` user cannot access certain memory regions or files if the SELinux policy forbids it. Forensic tools often temporarily set SELinux to "Permissive" if an exploit allows.

## Workflow

```mermaid
graph TD
    A[Seize Device] --> B{Is Device Locked?}
    B -- Yes --> C[Exploit/Bypass Lockscreen]
    C --> D[Full File System Extraction]
    B -- No --> E[Enable Developer Options]
    E --> F[ADB Logical Extraction]
    F --> G[Extract /sdcard media]
    F --> H[Query ContentProviders]
```

## Security Considerations
Executing `adb pull /data` as a non-root user will fail silently or throw Permission Denied. Forensic tools must cleanly handle these permission boundaries. Using `shell=True` in Python to execute ADB commands is highly discouraged due to injection risks; always use array-based subprocess execution.

## References
- Android Open Source Project (AOSP) - File-Based Encryption Documentation
- Cellebrite UFED Documentation - Android Extraction Techniques
- SANS FOR585 - Advanced Smartphone Forensics
