from fastapi import APIRouter, Depends, HTTPException
from app.models.cases import CaseDataResponse, CreateCaseRequest
from app.services.cases import CasesService

router = APIRouter()

def get_cases_service() -> CasesService:
    return CasesService()

@router.get("/", response_model=CaseDataResponse)
async def get_all_cases(service: CasesService = Depends(get_cases_service)):
    """
    Retrieve all active and closed cases.
    """
    return await service.get_all_cases()

@router.post("/")
async def create_case(req: CreateCaseRequest, service: CasesService = Depends(get_cases_service)):
    """
    Create and register a new forensic case.
    """
    try:
        return await service.create_case(req)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
