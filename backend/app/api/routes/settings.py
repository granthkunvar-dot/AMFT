"""Settings API routes."""
from fastapi import APIRouter
from app.services.timeline_audit_settings_service import SettingsService
from app.models.timeline_audit_settings import AppSettings

router = APIRouter()
_service = SettingsService()

@router.get("/", response_model=AppSettings)
async def get_settings():
    return _service.get_settings()

@router.patch("/", response_model=AppSettings)
async def update_settings(updates: dict):
    return _service.update_settings(updates)
