"""
Models for Logical Acquisition
"""

from pydantic import BaseModel
from typing import List, Optional

class AcquisitionStartRequest(BaseModel):
    serial: str
    case_id: str
    directories: List[str]

class AcquisitionProgress(BaseModel):
    job_id: str
    status: str             # "idle" | "running" | "completed" | "failed"
    case_id: Optional[str] = None
    serial: Optional[str] = None
    current_file: Optional[str] = None
    files_copied: int = 0
    total_files: int = 0
    progress_percent: int = 0
    transferred_bytes: int = 0
    speed_bps: float = 0
    eta_seconds: Optional[int] = None
    error: Optional[str] = None

class AcquisitionHistoryRecord(BaseModel):
    job_id: str
    case_id: str
    serial: str
    status: str
    start_time: str
    end_time: Optional[str] = None
    total_files: int
    transferred_bytes: int

class AcquisitionHistoryResponse(BaseModel):
    history: List[AcquisitionHistoryRecord]
