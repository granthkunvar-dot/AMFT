```mermaid
flowchart LR
    A[Connected Device] -->|ADB Pull| B(Raw Storage / Temp)
    B -->|SHA-256 Hash| C{Integrity Check}
    C -->|Pass| D[Evidence Database]
    C -->|Fail| E[Quarantine / Error]
    D --> F[Browser Parser]
    D --> G[Media Parser]
    D --> H[APK Analyzer]
    F --> I[Timeline Engine]
    G --> I
    H --> I
    I --> J[Forensic Report]
```
