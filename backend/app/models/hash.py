"""Pydantic models for Hashing and Integrity."""
from pydantic import BaseModel
from typing import List, Optional

class HashResult(BaseModel):
    file_name: str
    md5: str
    sha1: str
    sha256: str
    sha512: str
    size_bytes: int

class IntegrityCheckRequest(BaseModel):
    file_path: str
    expected_hash: str
    algorithm: str = "sha256"

class IntegrityCheckResult(BaseModel):
    file_path: str
    status: str  # VERIFIED, MODIFIED, UNKNOWN, FAILED
    expected_hash: str
    actual_hash: Optional[str] = None
    algorithm: str

class BulkIntegrityReport(BaseModel):
    total_files: int
    verified: int
    modified: int
    failed: int
    unknown: int
    results: List[IntegrityCheckResult]
