```mermaid
erDiagram
    CASES ||--o{ DEVICES : contains
    CASES ||--o{ AUDIT_LOGS : logs
    CASES ||--o{ EVIDENCE : owns
    DEVICES ||--o{ EVIDENCE : produces
    EVIDENCE ||--o{ BROWSER_HISTORY : extracts
    EVIDENCE ||--o{ MEDIA_METADATA : extracts
    EVIDENCE ||--o{ APK_ANALYSIS : extracts
    
    CASES {
        string id PK
        string case_number
        string status
        datetime created_at
    }
    
    DEVICES {
        string id PK
        string case_id FK
        string serial_number
        string model
    }
    
    EVIDENCE {
        string id PK
        string device_id FK
        string case_id FK
        string file_path
        string sha256
    }
    
    AUDIT_LOGS {
        string id PK
        string case_id FK
        string user
        string action
        string hash
    }
```
