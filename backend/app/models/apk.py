"""Pydantic models for APK Analysis module."""
from pydantic import BaseModel
from typing import List, Optional

class CertificateInfo(BaseModel):
    issuer: str
    subject: str
    serial_number: str
    valid_from: str
    valid_to: str
    fingerprint_sha256: str
    signature_algorithm: str

class Permission(BaseModel):
    name: str
    protection_level: str  # normal, dangerous, signature
    description: str

class Component(BaseModel):
    name: str
    exported: bool
    intent_filters: List[str] = []

class ApkInfo(BaseModel):
    package_name: str
    label: str
    version_name: str
    version_code: int
    min_sdk: int
    target_sdk: int
    compile_sdk: int
    file_size_bytes: int
    sha256: str
    md5: str
    signing_status: str  # signed, unsigned, v1, v2, v3
    certificate: Optional[CertificateInfo] = None
    permissions: List[Permission] = []
    activities: List[Component] = []
    services: List[Component] = []
    receivers: List[Component] = []
    providers: List[Component] = []
    native_libs: List[str] = []

class ApkAnalysisResponse(BaseModel):
    apk: ApkInfo
    dangerous_permission_count: int
    total_permission_count: int
    risk_score: int  # 0-100
