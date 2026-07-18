```mermaid
graph TD
    subgraph Frontend [React / Vite Frontend]
        UI[UI Components] --> State[React State / Context]
        State --> API[Axios API Layer]
    end

    subgraph Backend [FastAPI Backend]
        Router[API Routers] --> Services[Service Layer]
        Services --> Models[Pydantic Models]
        Services --> Security[Hash & Integrity Service]
    end

    subgraph Infrastructure
        ADB[Android Debug Bridge]
        SQLite[(SQLite Case Database)]
        Storage[Evidence Storage / NAS]
    end

    API -- JSON via HTTP --> Router
    Services -- Subprocess --> ADB
    Services -- Read/Write --> SQLite
    Services -- Read/Write --> Storage
    
    classDef primary fill:#1e293b,stroke:#3b82f6,stroke-width:2px,color:#f8fafc;
    classDef secondary fill:#0f172a,stroke:#10b981,stroke-width:2px,color:#f8fafc;
    classDef storage fill:#334155,stroke:#f59e0b,stroke-width:2px,color:#f8fafc;
    
    class Frontend primary;
    class Backend secondary;
    class Infrastructure storage;
```
