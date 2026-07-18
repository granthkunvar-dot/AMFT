# AMFT Project Status

## Project Overview
The Advanced Mobile Forensic Tool (AMFT) is a production-quality forensic extraction and analysis suite powered by React/Vite (frontend) + Python FastAPI (backend). It follows professional forensic standards comparable to Cellebrite UFED, Magnet AXIOM, and Autopsy.

## All Completed Modules

| Module | Frontend | Backend | API | Status |
|--------|----------|---------|-----|--------|
| Dashboard | ✅ | ✅ | ✅ | Live |
| Case Management | ✅ | ✅ | ✅ | Live |
| Device Acquisition | ✅ | ✅ | ✅ | Live ADB |
| Evidence Explorer | ✅ | ✅ | ✅ | Live |
| Browser Analysis | ✅ | ✅ | ✅ | Live |
| Media Analysis | ✅ | ✅ | ✅ | Live |
| APK Analysis | ✅ | ✅ | ✅ | Mock (ready for apktool) |
| Digital Profiling | ✅ | ✅ | ✅ | Mock (ready for takeout) |
| Recovery Engine | ✅ | ✅ | ✅ | Architecture complete |
| Timeline | ✅ | ✅ | ✅ | Live |
| Reports | ✅ | ✅ | ✅ | Live |
| Audit Logs | ✅ | ✅ | ✅ | Live |
| Settings | ✅ | ✅ | ✅ | Live |

## Backend API Endpoints
- `GET /api/v1/dashboard/`
- `GET /api/v1/cases/`
- `GET /api/v1/devices`, `GET /api/v1/device/adb-status`
- `POST /api/v1/acquisition/start`, `GET /api/v1/acquisition/status`
- `GET /api/v1/evidence/{case_id}/files`
- `POST /api/v1/recovery/carve`, `/sqlite/wal`, `/sqlite/freelist`
- `POST /api/v1/reports/generate`
- `GET /api/v1/apk/`
- `GET /api/v1/timeline/`
- `GET /api/v1/audit/`
- `GET /api/v1/settings/`, `PATCH /api/v1/settings/`
- `GET /api/v1/hash/generate`, `POST /api/v1/hash/verify`, `GET /api/v1/hash/bulk-report`
- `GET /api/v1/health`, `GET /api/v1/version`, `GET /api/v1/status`

## Documentation & Architecture (Phase 5)
- `docs/TIMELINE_RESEARCH.md`
- `docs/HASHING_AND_INTEGRITY.md`
- `docs/REPORTS_RESEARCH.md`
- `docs/DATABASE_ARCHITECTURE.md`
- `docs/TESTING_AND_LOGGING.md`
- `docs/SYSTEM_AUDIT.md`
- 5 Mermaid Architecture Diagrams (`docs/diagrams/`)

## Pending Features (Future Roadmap)
1. **Physical Extraction Support:** Integration with EDL/bootloader exploits for FFS acquisition.
2. **True SQLite B-Tree Carving:** Byte-level struct parsing with unallocated space recovery.
3. **WebSockets:** Replace polling in acquisition hooks with live telemetry streams.
4. **JWT Auth:** Replace session placeholder with real JWT authentication.
5. **APK Real Parsing:** Connect apktool/aapt/jadx as subprocesses in apk_service.py.

## Known Issues
- The bundle size exceeds Vite's 500 KB suggestion. This is expected for a single-bundle forensic suite with Recharts. Code-splitting can be added at any time.
- APK Analysis workspace shows mock data until an APK upload endpoint is connected to apktool.
