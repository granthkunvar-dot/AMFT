"""Timeline API routes."""
from fastapi import APIRouter
from app.services.timeline_audit_settings_service import TimelineService
from app.models.timeline_audit_settings import TimelineResponse

router = APIRouter()
_service = TimelineService()

@router.get("/", response_model=TimelineResponse)
async def get_timeline(case_id: str = "23-AF-0912"):
    return _service.get_events(case_id)
