from pydantic import BaseModel
from typing import List, Optional

class InvestigationLog(BaseModel):
    id: int
    time: str
    title: str
    desc: str
    investigator: str

class CaseRecord(BaseModel):
    id: str
    name: str
    status: str
    priority: str
    device: str
    deviceIcon: str
    acquisitionType: str
    investigator: str
    evidenceCount: str
    modified: str
    hashStatus: str
    custodyChain: str
    evidenceSize: str
    sha256: str
    sha256Status: str
    md5: str
    md5Status: str
    acquisitionMethod: str
    acquisitionDuration: str
    storageLocation: str
    lastIntegrityVerification: str
    analysisProgress: int
    osVersion: str
    investigationLog: List[InvestigationLog]

class GlobalTimelineActivity(BaseModel):
    id: int
    caseId: str
    time: str
    title: str
    investigator: str
    type: str

class CaseDataResponse(BaseModel):
    cases: List[CaseRecord]
    globalTimelineActivityData: List[GlobalTimelineActivity]

class CreateCaseRequest(BaseModel):
    id: str
    name: str
    investigator: str
    device: str
    priority: Optional[str] = "High"
