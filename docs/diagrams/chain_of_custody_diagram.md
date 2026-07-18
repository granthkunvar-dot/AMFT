```mermaid
stateDiagram-v2
    [*] --> Discovered
    Discovered --> Seized : Investigator Action
    Seized --> Acquired : Extraction via AMFT
    Acquired --> Analyzed : Forensic Processing
    Analyzed --> Reported : Court Preparation
    Reported --> Archived : Case Closed
    
    state Acquired {
        [*] --> HashGenerated
        HashGenerated --> StoredSecurely
    }
    
    state Analyzed {
        [*] --> HashVerified
        HashVerified --> Processed
    }
```
