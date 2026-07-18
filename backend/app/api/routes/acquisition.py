from fastapi import APIRouter, HTTPException
from typing import List

from app.models.acquisition import AcquisitionStartRequest, AcquisitionProgress, AcquisitionHistoryResponse
from app.services.acquisition_service import AcquisitionService

router = APIRouter()
_service = AcquisitionService()

@router.post("/start", response_model=AcquisitionProgress)
async def start_acquisition(req: AcquisitionStartRequest):
    try:
        return _service.start_acquisition(req.serial, req.case_id, req.directories)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/status", response_model=AcquisitionProgress)
async def get_status():
    return _service.get_status()

@router.get("/history", response_model=AcquisitionHistoryResponse)
async def get_history():
    history = _service.get_history()
    return AcquisitionHistoryResponse(history=history)
