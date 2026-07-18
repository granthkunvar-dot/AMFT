# SQLite Forensics & Low-Level Recovery

## Introduction
Because almost all structured data on iOS and Android (SMS, Contacts, Browsers, App Data) is stored in SQLite databases, SQLite forensics is arguably the most critical component of mobile data recovery. Forensic examiners do not simply query databases using `SELECT *`; they parse the physical binary structure to bypass application logic and recover deleted artifacts.

## SQLite Page Structure & B-Trees
SQLite files are divided into physical "pages" (commonly 4096 bytes). 
- **B-Tree Architecture:** Data is stored in B-Trees. An *Interior B-Tree Page* contains navigation keys to find data, while a *Leaf B-Tree Page* contains the actual row payload.
- When traversing a SQLite file forensically, tools ignore the SQL engine entirely and parse these pages byte-by-byte.

## The Freelist and Deleted Records
When a row is deleted, SQLite does not zero out the physical bytes on the disk immediately.
- **The Freelist:** SQLite maintains a pointer list (the Freelist) of pages that are no longer in active use.
- **Carving:** Forensic tools parse Freelist pages and unallocated space. By applying the schema format to the raw bytes in these unallocated pages, the tool can reconstruct rows that the application deleted days or weeks prior.
- **Auto Vacuum:** If a database is configured with `PRAGMA auto_vacuum = FULL`, SQLite will actively defragment and clear freelist pages, severely limiting forensic recovery. Fortunately, most mobile apps do not use Full Auto Vacuum due to performance overhead.

## WAL (Write-Ahead Log) Recovery
Most modern mobile databases operate in WAL mode.
- **Mechanism:** Instead of modifying the main `.db` file directly, modifications are appended to a `.db-wal` file. Periodically, a "checkpoint" merges the WAL frames back into the main database.
- **Forensic Goldmine:** The WAL file may contain multiple historical versions of the same row (e.g., a message being drafted, sent, and then deleted). By parsing the WAL file, examiners can build a micro-timeline of state changes.
- **Recovery Workflow:** A forensic parser reads the WAL file, identifies valid frames, and compares their sequence numbers against the main database. Any frame not yet checkpointed—or left behind due to a crash—is recovered.

## Corruption Recovery
SQLite databases extracted from damaged or partially wiped phones are often corrupt.
- Standard tools like DB Browser for SQLite will fail to open them.
- Forensic parsing bypasses the file header and scans for B-Tree Leaf Page headers (`0x0D`). If found, it attempts to extract the cell payload regardless of structural integrity.

## References
- SQLite Official File Format Specification
- Paul Sanderson: SQLite Forensics
