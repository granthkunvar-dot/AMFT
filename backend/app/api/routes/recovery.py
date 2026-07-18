from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.recovery_service import RecoveryService

router = APIRouter()
_service = RecoveryService()

class CarveRequest(BaseModel):
    stream_path: str
    output_dir: str

class SqliteRecoveryRequest(BaseModel):
    db_path: str

@router.get("/signatures")
async def get_signatures():
    """Returns the list of supported file carving signatures."""
    return {"signatures": _service.get_supported_signatures()}

@router.post("/carve")
async def carve_files(req: CarveRequest):
    """Initiates a byte-level file carving operation on a target stream."""
    try:
        return _service.carve_file(req.stream_path, req.output_dir)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/sqlite/wal")
async def recover_sqlite_wal(req: SqliteRecoveryRequest):
    """Parses a Write-Ahead Log to recover historical transactions."""
    try:
        return _service.recover_sqlite_wal(req.db_path)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/sqlite/freelist")
async def recover_sqlite_freelist(req: SqliteRecoveryRequest):
    """Carves SQLite freelist pages to recover deleted rows."""
    try:
        return _service.recover_deleted_sqlite_rows(req.db_path)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
