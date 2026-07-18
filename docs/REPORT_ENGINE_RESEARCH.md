# Forensic Reporting Engine

## Introduction
The end goal of any digital forensics investigation is the report. It must be structured, immutable, comprehensive, and legally defensible in a court of law.

## Professional Report Standards
We studied industry-standard tools including Cellebrite UFED Physical Analyzer, Magnet AXIOM, and Autopsy.

### Common Denominators
1. **Case Information:** Formal metadata including Case ID, Agency, Investigator Name, and Examiner Credentials.
2. **Device Information:** Serial number, IMEI, MAC addresses, OS version, and logical/physical acquisition methods used.
3. **Evidence Integrity:** SHA-256 / MD5 hashes of the original extraction image, paired with the cryptographic hash of the generated report to prove non-repudiation.
4. **Tool Validation:** The report must stamp the exact software version of the forensic tool used, to allow opposing counsel to verify known bugs or limitations of that specific build.
5. **Categorized Findings:** Bookmarked evidence structured logically (e.g., Messages, Media, Web History, Location Data).

## AMFT Report Architecture
We will implement a modular reporting engine that generates structured outputs.

### Export Formats
- **HTML (Primary):** Highly interactive, easily parsed by web browsers, and natively supports conversion to PDF via browser print-to-pdf engines.
- **JSON:** Machine-readable output for ingestion into massive e-Discovery platforms like Relativity or Nuix.
- **CSV:** Used heavily by analysts for timeline sorting in Excel.

### Workflow
```mermaid
graph TD
    A[User Selects 'Generate Report'] --> B[Compile Case Metadata]
    B --> C[Fetch Bookmarked Evidence]
    C --> D[Fetch Acquisition Logs & Hashes]
    D --> E[Compile HTML Template]
    E --> F[Generate SHA-256 of Report Content]
    F --> G[Append Signature Block]
    G --> H[Export File]
```

## Security Considerations
- **Immutability:** Once a report is generated, it should not be editable within the tool.
- **Sanitization:** Reports must sanitize user-generated inputs (like malicious file names retrieved from the device) to prevent XSS (Cross-Site Scripting) when the HTML report is opened by a prosecutor or defense attorney.
