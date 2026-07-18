"""Hashing and Integrity API routes."""
from fastapi import APIRouter
from app.services.hash_service import HashService
from app.models.hash import HashResult, IntegrityCheckRequest, IntegrityCheckResult, BulkIntegrityReport

router = APIRouter()
_service = HashService()

@router.get("/generate", response_model=HashResult)
async def generate_hash(file_path: str):
    """Generate cryptographic hashes for a given file path."""
    return _service.generate_hashes(file_path)

@router.post("/verify", response_model=IntegrityCheckResult)
async def verify_hash(request: IntegrityCheckRequest):
    """Verify a file's hash against an expected value."""
    return _service.verify_integrity(request)

@router.get("/bulk-report", response_model=BulkIntegrityReport)
async def get_bulk_report():
    """Retrieve a bulk integrity report for the entire case manifest."""
    return _service.bulk_verify()
