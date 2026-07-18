```mermaid
sequenceDiagram
    participant UI as React Frontend
    participant API as FastAPI Router
    participant Service as Backend Service
    participant SQLite as Database
    
    UI->>API: GET /api/v1/timeline/
    API->>Service: fetch_events(filters)
    Service->>SQLite: SELECT * FROM timeline_events
    SQLite-->>Service: raw_events
    Service->>Service: Normalize & Correlate
    Service-->>API: TimelineResponse (JSON)
    API-->>UI: 200 OK
    UI->>UI: Render Timeline UI & Charts
```
