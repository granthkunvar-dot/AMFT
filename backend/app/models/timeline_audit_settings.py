"""Pydantic models for Timeline, Audit Logs, and Settings modules."""
from pydantic import BaseModel
from typing import List, Optional, Dict, Any

# --- Timeline ---
class TimelineEvent(BaseModel):
    id: int
    timestamp: str
    title: str
    description: str
    module: str
    investigator: str
    severity: str  # info, warning, critical
    case_id: str
    evidence_type: Optional[str] = None

class TimelineResponse(BaseModel):
    events: List[TimelineEvent]
    total: int

# --- Audit Logs ---
class AuditLog(BaseModel):
    id: int
    timestamp: str
    user: str
    action: str
    module: str
    case_id: str
    ip_address: str
    status: str  # success, failed, warning
    hash: str
    severity: str  # low, medium, high, critical

class AuditLogResponse(BaseModel):
    logs: List[AuditLog]
    total: int

# --- Settings ---
class GeneralSettings(BaseModel):
    language: str = "en"
    timezone: str = "UTC"
    theme: str = "dark"
    session_timeout_minutes: int = 60

class AcquisitionSettings(BaseModel):
    evidence_directory: str = "./cases"
    case_directory: str = "./cases"
    hash_algorithm: str = "SHA-256"
    auto_hash_verification: bool = True
    auto_backup: bool = False

class ReportSettings(BaseModel):
    default_template: str = "standard"
    include_chain_of_custody: bool = True
    include_digital_signature: bool = True

class SecuritySettings(BaseModel):
    encryption_enabled: bool = True
    audit_logging: bool = True

class AdbSettings(BaseModel):
    adb_executable_path: str = "adb"
    adb_version: Optional[str] = None
    wireless_adb_enabled: bool = False
    wireless_adb_host: str = ""
    wireless_adb_port: int = 5555

class AppSettings(BaseModel):
    general: GeneralSettings = GeneralSettings()
    acquisition: AcquisitionSettings = AcquisitionSettings()
    reports: ReportSettings = ReportSettings()
    security: SecuritySettings = SecuritySettings()
    adb: AdbSettings = AdbSettings()
    app_version: str = "1.2.0"
