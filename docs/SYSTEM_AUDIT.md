# System Architecture Review & Audit (Phase 5)

## Overview
As AMFT transitions from a Phase 1 prototype to a Phase 5 professional tool, an architectural audit is necessary to identify technical debt, bottlenecks, and security risks.

## 1. Architectural Consistency
- **Frontend (React/Vite):** The application successfully maintains a strict "100vh" desktop-app layout. The 3-pane architecture (Sidebar, Workspace, Inspector) is consistently applied across all major forensic modules (Browser, Media, APK, Profiling).
- **Backend (FastAPI):** The modular service pattern (`services/` and `models/` separating business logic from routing) is robust. Pydantic models effectively enforce API contracts.

## 2. Identified Bottlenecks & Improvements
- **Bundle Size:** Vite currently warns about chunk sizes >500KB due to `recharts` being bundled into the main chunk. 
  - *Recommendation:* Implement React `lazy()` and `Suspense` for heavy modules (like the Timeline and Profiling workspace) to dynamically load charting libraries only when needed.
- **Polling vs. WebSockets:** The Device Acquisition module currently uses HTTP polling to check ADB status. 
  - *Recommendation:* Upgrade to FastAPI WebSockets for live, bi-directional telemetry during physical/logical extractions.
- **Synchronous vs. Asynchronous Services:** While FastAPI routes are `async def`, some underlying services (e.g., file carving in the Recovery Engine) may be blocking the main event loop.
  - *Recommendation:* Offload heavy CPU-bound tasks (like SHA-256 hashing large files or carving SQLite databases) to background tasks (`fastapi.BackgroundTasks` or Celery/Redis).

## 3. Duplicate Code & UI Refactoring
- **Data Layer Repetition:** `dashboardData.js`, `apkData.js`, `profilingData.js`, etc., contain hardcoded mock data. As we transition to a real backend, these files should be deprecated or moved strictly to a `tests/fixtures/` directory.
- **Component Reuse:** The `KPICard` component is excellently reused across 5 different modules. However, table structures (like in Audit Logs and Profiling) share significant boilerplate (sticky headers, hover states).
  - *Recommendation:* Abstract a generic `<DataTable columns={...} data={...} />` component.

## 4. Security Risks
- **Shell Commands:** The ADB service must strictly enforce `shell=False` in `subprocess.run()` to prevent command injection from maliciously named files on the target device.
- **Auth Missing:** The current system uses placeholder session variables. A real JWT (JSON Web Token) authentication layer must be implemented before deploying the server in a networked lab environment.
- **Path Traversal:** File paths passed from the frontend to the backend (e.g., in the Recovery Engine) must be heavily sanitized to prevent directory traversal attacks against the host machine.
