from fastapi import APIRouter, HTTPException, Response
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from typing import Dict, Any, Optional
from app.services.report_service import ReportService

router = APIRouter()
_service = ReportService()

class ReportRequest(BaseModel):
    case_id: str
    format: str = "json" # "json", "html", "pdf", or "csv"
    case_data: Dict[str, Any]

@router.post("/generate")
async def generate_report(req: ReportRequest):
    """
    Generates a forensic report in the specified format.
    """
    try:
        fmt = req.format.lower()
        if fmt == "html":
            html_content = _service.generate_html_report(req.case_id, req.case_data)
            return HTMLResponse(content=html_content)
        elif fmt == "json":
            return _service.generate_json_report(req.case_id, req.case_data)
        elif fmt == "pdf":
            pdf_data = _service.generate_pdf_report(req.case_id, req.case_data)
            return Response(
                content=pdf_data,
                media_type="application/pdf",
                headers={"Content-Disposition": f"attachment; filename=report_{req.case_id}.pdf"}
            )
        elif fmt == "csv":
            csv_data = _service.generate_csv_report(req.case_id, req.case_data)
            return Response(
                content=csv_data,
                media_type="text/csv",
                headers={"Content-Disposition": f"attachment; filename=report_{req.case_id}.csv"}
            )
        else:
            raise HTTPException(status_code=400, detail="Unsupported format. Use 'json', 'html', 'pdf', or 'csv'.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
