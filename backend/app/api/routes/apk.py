"""APK Analysis API routes."""
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.apk_service import ApkService
from app.models.apk import ApkAnalysisResponse
import tempfile
from pathlib import Path

router = APIRouter()
_service = ApkService()

@router.get("/", response_model=ApkAnalysisResponse)
async def get_apk_analysis():
    """Returns the current APK analysis result (mock or active)."""
    return _service.get_analysis()

@router.post("/upload", response_model=ApkAnalysisResponse)
async def upload_apk(file: UploadFile = File(...)):
    """Upload and parse an Android APK package file."""
    if not file.filename.endswith(".apk"):
        raise HTTPException(status_code=400, detail="Only APK files are supported.")
        
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".apk") as tmp:
            tmp.write(await file.read())
            tmp_path = Path(tmp.name)
            
        try:
            analysis = _service.parse_apk(tmp_path)
            return analysis
        finally:
            if tmp_path.exists():
                tmp_path.unlink()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to analyze APK: {str(e)}")
