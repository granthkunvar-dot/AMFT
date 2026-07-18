# Forensic Reporting Research & Standards

## The Role of the Report
The forensic report is the ultimate deliverable of the digital forensic process. It translates highly technical data (hex dumps, SQLite write-ahead logs, Android intent broadcasts) into a format that is understandable by non-technical stakeholders (lawyers, judges, HR departments, executives).

## Types of Reports
1. **Executive Summary:** High-level overview of findings. Answers the "who, what, when, where" without technical jargon. (e.g., "The device contained 14 instances of the targeted keyword.")
2. **Investigator Report:** A working document for detectives/investigators. Contains detailed timelines, contact networks, and flagged evidence, but excludes deep technical metadata (like inode numbers or byte offsets).
3. **Technical/Comprehensive Report:** The exhaustive record. Includes every piece of metadata, hash values, extraction logs, and chain of custody documentation. Necessary for court admissibility and peer review.

## Court Admissibility & Chain of Custody
For a report to be admissible in a court of law, it must adhere to strict standards:
- **Reproducibility:** Another examiner using the same tool (or a different tool) on the original evidence must yield the exact same results.
- **Chain of Custody Integration:** The report must include the complete hardware and software chain of custody. (e.g., Device seized by John Doe on 10/12, Extracted by Jane Smith on 10/13 using AMFT v4.2).
- **Immutability (Report Sealing):** Once generated, a report cannot be altered. Modern tools achieve this by generating a SHA-256 hash of the final PDF, which is then digitally signed.

## Output Formats
- **PDF:** The standard for immutable, printed presentation.
- **HTML:** Useful for interactive reports (e.g., clickable links to extracted images or local videos).
- **JSON:** Required for tool interoperability (e.g., exporting AMFT findings into Magnet AXIOM or a SIEM).
- **CSV:** Useful for raw data exports (e.g., lists of URLs or Contacts) for sorting in Excel.
