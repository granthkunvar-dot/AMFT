# AMFT Database Architecture & Forensics Storage

## Database Selection: SQLite
AMFT utilizes SQLite as its primary relational data store. In a forensic context, SQLite is highly advantageous:
1. **Portability:** The entire case database is a single `.sqlite3` file, making it easy to archive with the evidence package.
2. **Isolation:** Each Case (`2023-AF-0912`) gets its own isolated SQLite database, preventing cross-contamination of evidence between cases.
3. **Forensic Integrity:** SQLite supports WAL (Write-Ahead Logging) and robust ACID transactions, ensuring that if AMFT crashes during a long extraction, the database does not corrupt.

## Schema Design & Normalization
The database follows a normalized relational structure to reduce redundancy, but prioritizes read-heavy analytical queries.

### Core Tables
- `cases`: id, case_number, investigator_id, status, created_at, closed_at
- `investigators`: id, username, full_name, badge_number
- `devices`: id, case_id, serial_number, model, os_version, extraction_type
- `evidence_items`: id, case_id, file_path, file_size, md5, sha256, acquired_at

### Analysis Tables
- `browser_history`: id, device_id, url, title, visit_time, visit_count
- `media_metadata`: id, evidence_id, mime_type, width, height, latitude, longitude, make, model
- `apk_analysis`: id, evidence_id, package_name, risk_score, dangerous_permissions
- `timeline_events`: id, case_id, source_module, timestamp, event_title, severity

### System Tables
- `audit_logs`: id, case_id (nullable), user, action, timestamp, status, hash (IMMUTABLE)
- `settings`: key, value (JSON)

## Indexing Strategy
To ensure the UI remains highly responsive during timeline generation or global searches:
- `CREATE INDEX idx_timeline_time ON timeline_events(timestamp);`
- `CREATE INDEX idx_browser_url ON browser_history(url);`
- `CREATE INDEX idx_evidence_hash ON evidence_items(sha256);`

## Foreign Keys & Relationships
Foreign keys strictly enforce data integrity. If a device is deleted (which should rarely happen in forensics, but theoretically), `ON DELETE CASCADE` is explicitly **NOT** used for evidence tables. Instead, `ON DELETE RESTRICT` is used to prevent accidental deletion of associated forensic artifacts.
