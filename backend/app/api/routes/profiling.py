"""Digital Profiling API routes."""
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.profiling_service import ProfilingService
from app.models.profiling import TakeoutProfileResponse
import tempfile
from pathlib import Path

router = APIRouter()
_service = ProfilingService()

@router.get("/", response_model=TakeoutProfileResponse)
async def get_profiling_data(case_id: str = "23-AF-0912"):
    """Returns the parsed Digital Profile from Google Takeout."""
    return _service.get_profile(case_id)

@router.post("/import", response_model=TakeoutProfileResponse)
async def import_takeout(case_id: str = "23-AF-0912", file: UploadFile = File(...)):
    """Upload and parse a Google Takeout ZIP archive."""
    if not file.filename.endswith(".zip"):
        raise HTTPException(status_code=400, detail="Only ZIP archives are supported.")
        
    try:
        # Create a temporary file to write the upload contents
        with tempfile.NamedTemporaryFile(delete=False, suffix=".zip") as tmp:
            tmp.write(await file.read())
            tmp_path = Path(tmp.name)
            
        try:
            profile = _service.parse_zip(tmp_path, case_id)
            return profile
        finally:
            # Clean up the temporary file
            if tmp_path.exists():
                tmp_path.unlink()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse Takeout archive: {str(e)}")
