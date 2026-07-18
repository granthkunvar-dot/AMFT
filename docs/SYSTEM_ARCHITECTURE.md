# System Architecture Audit Report

## Introduction
An extensive architectural audit was performed on the AMFT (Android Mobile Forensic Tool) codebase, encompassing both the React/Vite frontend and the FastAPI backend. The goal is to identify technical debt, security vulnerabilities, performance bottlenecks, and non-compliance with professional forensic standards.

## Audit Findings

### 1. Frontend Architecture (React)
- **Large Component Violations:** `DeviceAcquisition.jsx` and `MainDashboard.jsx` exceed 250 lines and act as "God Components." They manually merge state from polling hooks and handle complex UI rendering logic simultaneously. 
  - *Recommendation:* Abstract the sub-panes (like the split-pane layouts) into reusable layout wrappers.
- **Duplicate Logic:** The UI components `AcquisitionQuickActions.jsx` and `ExplorerQuickActions.jsx` use nearly identical button rendering patterns.
  - *Recommendation:* Create a unified `<SharedQuickActionBtn>` component.
- **Race Conditions:** Polling hooks like `useAcquisition` use `setInterval`. If an API response is delayed (e.g., due to heavy ADB I/O), the interval may stack unresolved promises, causing UI stutter.
  - *Recommendation:* Switch to a recursive `setTimeout` or WebSockets for live telemetry.

### 2. Backend Architecture (FastAPI)
- **Improper Async Usage / Blocking I/O:** The `acquisition_service.py` originally used standard blocking `subprocess.run`. We mitigated this by utilizing `asyncio.get_running_loop().run_in_executor`, but heavy file hashing is still executed sequentially. 
  - *Recommendation:* Implement a thread-pool for cryptographic hashing or offload to a dedicated Celery worker.
- **Memory Problems:** The `/api/v1/evidence/{case_id}/files` endpoint reads `acquisition_log.json` directly into memory using `json.load`. If a case contains 500,000 files, this will cause an Out-Of-Memory (OOM) crash.
  - *Recommendation:* Use an iterative JSON parser like `ijson` or migrate the log to SQLite.
- **Scalability Issues:** State tracking in `acquisition_service.py` is held in a global memory variable (`_current_job`). This means the server cannot scale horizontally (e.g., behind Gunicorn with multiple workers).
  - *Recommendation:* Move job state tracking into Redis or a local SQLite database.

### 3. Security Risks
- **Command Injection:** The `ADBService` mandates `shell=False`, which prevents `&&` or `|` injection. However, path traversal is still theoretically possible if a malicious device broadcasts a crafted filename (e.g., `../../etc/passwd`) which is then blindly pulled via `adb pull`.
  - *Recommendation:* Implement strict path sanitization using `os.path.abspath` to ensure the target write path stays inside the case folder.
- **CORS Configuration:** Currently open or broadly configured during development. 
  - *Recommendation:* Lock down CORS to specific loopback ports (e.g., `localhost:5173`) in production.

### 4. Forensic Layer Audit
- **ADB Layer:** Reliable, but relies on the OS `adb` binary. If the local ADB daemon crashes, the FastAPI backend throws an unhandled exception.
- **Recovery Layer:** The `recovery_service.py` uses modular signature dictionaries but currently simulates B-Tree carving. For production, true byte-level `struct.unpack` is required.
- **Report Layer:** Generates secure hashes (`sha-256`), but currently uses standard Python `json.dumps` for hashing. Dictionary ordering can cause hash mismatches across different environments.
  - *Recommendation:* Enforce strict UTF-8 byte serialization and deterministic key sorting.

## Conclusion
The AMFT architecture is highly modular and visually distinct, demonstrating a solid foundation. However, to transition from a robust prototype to an enterprise forensic suite, the application must adopt WebSockets for telemetry, SQLite for state tracking, and thread pools for cryptographic hashing.
