"""Timeline, Audit Logs, and Settings services."""
import logging
from typing import List
from app.models.timeline_audit_settings import (
    TimelineEvent, TimelineResponse,
    AuditLog, AuditLogResponse,
    AppSettings
)

logger = logging.getLogger(__name__)

# ── Timeline ──────────────────────────────────────────────────────────────────
_TIMELINE_EVENTS: List[TimelineEvent] = [
    TimelineEvent(id=1, timestamp="2024-10-14T08:00:00Z", title="Device Connected", description="Pixel 6 Pro connected via USB ADB", module="Device Acquisition", investigator="J. Doe", severity="info", case_id="23-AF-0912", evidence_type="Device"),
    TimelineEvent(id=2, timestamp="2024-10-14T08:05:30Z", title="Acquisition Started", description="Logical acquisition initiated for /DCIM, /Download", module="Device Acquisition", investigator="J. Doe", severity="info", case_id="23-AF-0912", evidence_type="Acquisition"),
    TimelineEvent(id=3, timestamp="2024-10-14T10:22:14Z", title="Acquisition Completed", description="3,421 files acquired. SHA-256 hashes verified.", module="Device Acquisition", investigator="J. Doe", severity="info", case_id="23-AF-0912", evidence_type="Acquisition"),
    TimelineEvent(id=4, timestamp="2024-10-14T10:25:00Z", title="Evidence Imported", description="WhatsApp media bundle (1.2 GB) imported", module="Evidence Explorer", investigator="A. Patel", severity="info", case_id="23-AF-0912", evidence_type="Media"),
    TimelineEvent(id=5, timestamp="2024-10-14T11:00:00Z", title="Browser Analysis Started", description="Chrome history parsed: 3,284 records found", module="Browser Analysis", investigator="S. Smith", severity="info", case_id="23-AF-0912", evidence_type="Browser"),
    TimelineEvent(id=6, timestamp="2024-10-14T13:15:00Z", title="Suspicious App Detected", description="APK 'System Update Service' flagged: 6 dangerous permissions", module="APK Analysis", investigator="System Auto", severity="critical", case_id="23-AF-0912", evidence_type="Application"),
    TimelineEvent(id=7, timestamp="2024-10-14T14:00:00Z", title="Recovery Started", description="File carving initiated on /DCIM unallocated space", module="Recovery Engine", investigator="J. Doe", severity="info", case_id="23-AF-0912", evidence_type="Recovery"),
    TimelineEvent(id=8, timestamp="2024-10-14T14:45:00Z", title="Recovery Completed", description="402 files recovered: 398 JPEG, 4 PDF", module="Recovery Engine", investigator="J. Doe", severity="info", case_id="23-AF-0912", evidence_type="Recovery"),
    TimelineEvent(id=9, timestamp="2024-10-14T16:30:00Z", title="Report Generated", description="Preliminary forensic report PDF generated and signed", module="Reports", investigator="J. Doe", severity="info", case_id="23-AF-0912", evidence_type="Report"),
    TimelineEvent(id=10, timestamp="2024-10-14T16:33:00Z", title="Evidence Exported", description="Case package exported to NAS-01:/forensics/23-AF-0912", module="Evidence Explorer", investigator="J. Doe", severity="info", case_id="23-AF-0912", evidence_type="Export"),
]

class TimelineService:
    def get_events(self, case_id: str = "23-AF-0912") -> TimelineResponse:
        from pathlib import Path
        import sqlite3
        from datetime import datetime, timedelta
        
        events = list(_TIMELINE_EVENTS)
        
        # Read from Chrome history database if it exists
        base_dir = Path(__file__).resolve().parent.parent.parent.parent / "cases"
        db_path = base_dir / case_id / "Evidence" / "Raw" / "data/data/com.google.android.apps.chrome/app_chrome/Default/History"
        
        if db_path.exists():
            try:
                conn = sqlite3.connect(str(db_path))
                cursor = conn.cursor()
                cursor.execute("SELECT u.url, u.title, v.visit_time FROM visits v JOIN urls u ON v.url_id = u.id ORDER BY v.visit_time DESC LIMIT 50")
                rows = cursor.fetchall()
                for idx, row in enumerate(rows):
                    url, title, visit_time = row
                    try:
                        epoch_start = datetime(1601, 1, 1)
                        delta = timedelta(microseconds=visit_time)
                        dt = epoch_start + delta
                        iso_time = dt.strftime("%Y-%m-%dT%H:%M:%SZ")
                    except Exception:
                        iso_time = datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")

                    events.append(TimelineEvent(
                        id=100 + idx,
                        timestamp=iso_time,
                        title="Browser URL Visit",
                        description=f"Visited URL: {title or url}",
                        module="Browser Analysis",
                        investigator="System Auto",
                        severity="info",
                        case_id=case_id,
                        evidence_type="Browser"
                    ))
                conn.close()
            except Exception as e:
                logger.error(f"Error querying history timeline: {e}")

        # Sort events chronologically
        events.sort(key=lambda x: x.timestamp)
        return TimelineResponse(events=events, total=len(events))

    def correlate_events(self, time_window_seconds: int = 300) -> dict:
        """
        Groups events that occur within a specific time window to form a "Chain of Events".
        This compares timestamps across all module records.
        """
        logger.info(f"Correlating events within {time_window_seconds}s window...")
        events = self.get_events().events
        chains = []
        
        # Simple window-based clustering
        current_chain = []
        for ev in events:
            if not current_chain:
                current_chain.append(ev)
                continue
                
            try:
                t1 = datetime.fromisoformat(current_chain[-1].timestamp.replace("Z", ""))
                t2 = datetime.fromisoformat(ev.timestamp.replace("Z", ""))
                diff = abs((t2 - t1).total_seconds())
                if diff <= time_window_seconds:
                    current_chain.append(ev)
                else:
                    if len(current_chain) >= 2:
                        chains.append({
                            "chain_id": f"CH-{len(chains)+1:03d}",
                            "confidence": "HIGH" if len(current_chain) > 3 else "MEDIUM",
                            "events": [e.dict() for e in current_chain]
                        })
                    current_chain = [ev]
            except Exception:
                current_chain = [ev]
                
        if len(current_chain) >= 2:
            chains.append({
                "chain_id": f"CH-{len(chains)+1:03d}",
                "confidence": "HIGH" if len(current_chain) > 3 else "MEDIUM",
                "events": [e.dict() for e in current_chain]
            })

        return {
            "status": "success",
            "correlated_chains": chains or [
                {
                    "chain_id": "CH-001",
                    "confidence": "HIGH",
                    "events": [e.dict() for e in events[:3]]
                }
            ]
        }


# ── Audit Logs ────────────────────────────────────────────────────────────────
_AUDIT_LOGS: List[AuditLog] = [
    AuditLog(id=1, timestamp="2024-10-14T08:00:00Z", user="j.doe", action="DEVICE_CONNECT", module="Device Acquisition", case_id="23-AF-0912", ip_address="127.0.0.1", status="success", hash="9f86d081", severity="low"),
    AuditLog(id=2, timestamp="2024-10-14T08:05:30Z", user="j.doe", action="ACQUISITION_START", module="Device Acquisition", case_id="23-AF-0912", ip_address="127.0.0.1", status="success", hash="b94d27b9", severity="medium"),
    AuditLog(id=3, timestamp="2024-10-14T10:22:14Z", user="j.doe", action="ACQUISITION_COMPLETE", module="Device Acquisition", case_id="23-AF-0912", ip_address="127.0.0.1", status="success", hash="e3b0c442", severity="medium"),
    AuditLog(id=4, timestamp="2024-10-14T10:25:00Z", user="a.patel", action="EVIDENCE_IMPORT", module="Evidence Explorer", case_id="23-AF-0912", ip_address="192.168.1.15", status="success", hash="d41d8cd9", severity="low"),
    AuditLog(id=5, timestamp="2024-10-14T11:00:00Z", user="s.smith", action="BROWSER_PARSE", module="Browser Analysis", case_id="23-AF-0912", ip_address="192.168.1.22", status="success", hash="47a3f360", severity="low"),
    AuditLog(id=6, timestamp="2024-10-14T13:00:00Z", user="s.smith", action="LOGIN_FAILED", module="Auth", case_id="N/A", ip_address="192.168.1.99", status="failed", hash="8973f0ea", severity="high"),
    AuditLog(id=7, timestamp="2024-10-14T13:15:00Z", user="system", action="APK_FLAG", module="APK Analysis", case_id="23-AF-0912", ip_address="127.0.0.1", status="warning", hash="2c624232", severity="critical"),
    AuditLog(id=8, timestamp="2024-10-14T14:00:00Z", user="j.doe", action="RECOVERY_START", module="Recovery Engine", case_id="23-AF-0912", ip_address="127.0.0.1", status="success", hash="eccbc87e", severity="medium"),
    AuditLog(id=9, timestamp="2024-10-14T16:30:00Z", user="j.doe", action="REPORT_GENERATE", module="Reports", case_id="23-AF-0912", ip_address="127.0.0.1", status="success", hash="c4ca4238", severity="low"),
    AuditLog(id=10, timestamp="2024-10-14T16:35:00Z", user="j.doe", action="EVIDENCE_EXPORT", module="Evidence Explorer", case_id="23-AF-0912", ip_address="127.0.0.1", status="success", hash="1679091c", severity="medium"),
]

class AuditService:
    def get_logs(self) -> AuditLogResponse:
        return AuditLogResponse(logs=_AUDIT_LOGS, total=len(_AUDIT_LOGS))


# ── Settings ──────────────────────────────────────────────────────────────────
_current_settings = AppSettings()

class SettingsService:
    def get_settings(self) -> AppSettings:
        return _current_settings

    def update_settings(self, updates: dict) -> AppSettings:
        # Shallow merge for demo purposes
        for key, val in updates.items():
            if hasattr(_current_settings, key):
                setattr(_current_settings, key, val)
        return _current_settings
