# Timeline Research: Event Sequencing & Reconstruction

## Overview
Digital timeline reconstruction is one of the most critical aspects of digital forensics. A timeline normalizes disparate events (filesystem timestamps, browser history, SMS logs, GPS pings) into a single chronological stream, enabling investigators to deduce causality, user intent, and chain of events.

## Timestamp Formats & Normalization
Digital artifacts store time in fundamentally different formats based on the underlying architecture:
- **Unix Epoch:** Seconds (or milliseconds) since Jan 1, 1970. Standard across Android (ext4/f2fs, SQLite).
- **WebKit Timestamps:** Microseconds since Jan 1, 1601. Common in Chrome/Safari browser history.
- **FILETIME:** 100-nanosecond intervals since Jan 1, 1601. Often found in Microsoft-related artifacts.
- **Mac Absolute Time (Cocoa):** Seconds since Jan 1, 2001. Common in iOS artifacts (relevant if AMFT expands to iOS).

**Time Normalization Strategy:** 
All events must be converted to **UTC (Coordinated Universal Time)** for backend storage and correlation. The presentation layer (React) can then convert UTC to the investigator's Local Time (configurable in Settings), displaying the UTC offset (e.g., `14:00:00 UTC-5`) to prevent confusion.

## Cross-Module Event Synchronization
AMFT consolidates events from multiple sources:
1. **Filesystem (MAC Times):** Modified, Accessed, Created timestamps from the physical/logical acquisition.
2. **Application Databases (SQLite):** e.g., WhatsApp `msg_date`, Chrome `last_visit_time`.
3. **Audit Logs:** Investigator actions (e.g., `DEVICE_CONNECTED`, `REPORT_GENERATED`).

**Correlation Engine:**
A correlation engine groups proximal events to form a "Chain of Events". For example, a web search for "how to wipe phone" (Browser Analysis) followed 2 minutes later by a Factory Reset command (System Logs) forms a high-confidence behavioral pattern.

## Limitations & Edge Cases
1. **Timestamp Forgery/Manipulation:** Advanced users can alter system time (`date` command) or use utilities like `touch` to modify MAC times (timestomping).
2. **Timezone Shifts:** If a device crosses timezones, local time artifacts (like Exif data in JPEGs without GPS) may appear out of sync with UTC-based artifacts.
3. **Database Write-Ahead Logging (WAL):** SQLite artifacts may not commit to the main database immediately, leading to slight temporal discrepancies during recovery.
