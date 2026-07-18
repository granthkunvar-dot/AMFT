# Data Recovery & File Carving

## Introduction
Data recovery involves the identification and extraction of files or fragments without relying on the file system's metadata (like the Master File Table in NTFS or the inode table in EXT4). This is commonly known as "carving."

## File Carving Architecture
Carving engines scan physical disk images or logical memory dumps linearly, searching for known byte signatures (Magic Numbers).

### Signature-Based Carving
- **Header:** A known sequence of bytes indicating the start of a file type. (e.g., JPEG starts with `FF D8 FF E0`).
- **Footer:** A sequence indicating the end of the file. (e.g., JPEG ends with `FF D9`).
- **Extraction:** The engine extracts all bytes between the header and the footer.

### Advanced Carving Scenarios
- **Fragmented Files:** Standard header/footer carving fails if a file is fragmented across non-contiguous disk sectors. Advanced tools use Smart Carving, which calculates entropy and file structure validations to piece fragments together.
- **Header-Maximum Size Carving:** If a file type lacks a defined footer (like many raw audio formats), the engine extracts a predefined maximum byte limit starting from the header.

## Recovery Scenarios
- **SD Cards:** Formatted as exFAT or FAT32, SD cards are the easiest to carve because they lack advanced File-Based Encryption. Deleted media can often be recovered flawlessly.
- **Android Internal Storage:** Modern Android devices use FBE (File Based Encryption). Unallocated space on the flash memory contains encrypted bytes. **Carving unallocated space on a modern Android device will yield 0 usable files**, as the decryption keys for deleted files are destroyed or the cipher stream cannot be synchronized without file system metadata.
- **Logical Recovery:** For encrypted devices, recovery focuses entirely on unallocated space *within* logical files (like SQLite freelists) rather than the physical flash memory.

## Anti-Forensics
Anti-forensic techniques aim to thwart carving:
- **Zero-filling:** Wiping free space with zeroes.
- **TRIM command:** Flash memory controllers use TRIM to erase blocks marked as deleted by the OS, permanently destroying data before a forensic image can be taken.
- **Encryption:** As noted, FBE serves as the ultimate anti-carving mechanism.

## Proposed Recovery Workflow
```mermaid
graph TD
    A[Input: Raw Stream/Logical File] --> B[Signature Scanner]
    B --> C{Header Found?}
    C -- Yes --> D[Scan for Footer]
    D --> E{Footer Found?}
    E -- Yes --> F[Extract Byte Array]
    F --> G[Validate Integrity]
    E -- No --> H[Extract to Max Size]
    G --> I[Save Recovered Artifact]
```
