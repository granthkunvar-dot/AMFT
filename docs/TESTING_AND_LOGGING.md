# Secure Logging, Error Handling & Testing Standards

## OWASP Logging Standards in Forensics
Forensic applications must adhere to the highest logging standards (OWASP) to ensure that the tool itself cannot be compromised, and that any failure during extraction or analysis is strictly documented.
- **Never Log Sensitive Evidence:** Do not log raw passwords, decryption keys, or unhashed PII extracted from the device.
- **Structured Logging:** Use JSON-formatted logs. This allows external SIEMs (Security Information and Event Management systems) to ingest AMFT logs for auditing.
- **Log Immutability:** Logs (specifically Audit Logs) should be hashed or written to append-only storage.

## Exception Handling
- **Fail Securely:** If the recovery engine encounters a corrupt SQLite B-Tree, it must catch the exception, log the exact byte offset of the failure, alert the user, and *continue* processing the rest of the file if possible. It must never crash the entire application.
- **Global Error Handlers:** The FastAPI backend implements a global exception middleware. Any unhandled Python exception is caught, logged with a stack trace (internally), and returns a sanitized `500 Internal Server Error` to the React frontend.
- **Frontend Error Boundaries:** React implements an `<ErrorBoundary>` around major components (like the Timeline or Media Grid). If a specific component crashes, the rest of the application (and sidebar navigation) remains functional.

## Testing Strategy
1. **Unit Testing (Pytest / Jest):** Test individual pure functions (e.g., verifying that the timestamp normalization function correctly converts Android Epoch to UTC).
2. **Integration Testing:** Test the interaction between modules (e.g., extracting an APK and verifying the Timeline service successfully registers the `APK_FLAG` event).
3. **Regression Testing:** Ensure that updates to the ADB extraction module do not break the existing logical acquisition flows.
4. **Validation/Stress Testing:** Test the system by importing a massive Google Takeout file (e.g., 50GB) to ensure the React UI does not lock up and the backend streams the parsing correctly without OOM (Out Of Memory) errors.
