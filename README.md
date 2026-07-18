# Advanced Mobile Forensic Tool (AMFT)

## Overview
AMFT is a comprehensive, professional-grade digital forensics application designed for the acquisition, analysis, and reporting of digital evidence from Android devices. It provides an intuitive, high-performance UI (React + Vite) coupled with a robust, asynchronous backend (FastAPI).

## Architecture
- **Frontend**: React, Vite, Tailwind CSS, Recharts. Features a modular, dark-mode-first 100vh desktop layout.
- **Backend**: Python 3, FastAPI, Pydantic, Uvicorn. Implements a modular service layer pattern.
- **Storage**: SQLite for relational metadata and case isolation. Local file system for raw evidence storage.

## Features
- **Case Management**: Isolate investigations and manage metadata.
- **Live Device Acquisition**: Integrate with Android Debug Bridge (ADB) for physical/logical extractions.
- **Evidence Explorer**: Browse file systems, view hex dumps, and analyze media.
- **Digital Profiling**: Ingest and correlate cloud extractions (e.g., Google Takeout).
- **Timeline Engine**: Reconstruct chronological event chains across all parsed artifacts.
- **Integrity Center**: Verifiable MD5, SHA-1, and SHA-256 cryptographic hashing to maintain chain of custody.
- **Reporting**: Generate immutable, digitally signed forensic reports.

## Getting Started

### Prerequisites
- Node.js (v18+)
- Python (3.10+)
- ADB (Android SDK Platform-Tools)

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Or `.\venv\Scripts\activate` on Windows
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

### Frontend Setup
```bash
npm install
npm run dev
```

## Documentation
See the `docs/` folder for comprehensive architectural and forensic research:
- `DATABASE_ARCHITECTURE.md`
- `HASHING_AND_INTEGRITY.md`
- `TIMELINE_RESEARCH.md`
- `REPORTS_RESEARCH.md`
- `SYSTEM_AUDIT.md`
- `TESTING_AND_LOGGING.md`
- `diagrams/` (Mermaid architectural flows)
