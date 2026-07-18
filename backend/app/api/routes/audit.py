"""Audit Logs API routes."""
from fastapi import APIRouter
from app.services.timeline_audit_settings_service import AuditService
from app.models.timeline_audit_settings import AuditLogResponse

router = APIRouter()
_service = AuditService()

@router.get("/", response_model=AuditLogResponse)
async def get_audit_logs():
    return _service.get_logs()
