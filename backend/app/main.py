from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

# In a real app we'd import the main router here
from app.api.routes import dashboard, cases, devices, acquisition, evidence, recovery, reports, apk, timeline, audit, profiling, hash, browser, investigation_state
from app.api.routes import settings as settings_route
from fastapi import Request
from fastapi.responses import JSONResponse
import logging
import traceback

logger = logging.getLogger(__name__)

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# Set all CORS enabled origins
if settings.BACKEND_CORS_ORIGINS:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[str(origin) for origin in settings.BACKEND_CORS_ORIGINS],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

@app.middleware("http")
async def global_exception_middleware(request: Request, call_next):
    try:
        return await call_next(request)
    except Exception as exc:
        logger.error(f"Global exception caught: {exc}\n{traceback.format_exc()}")
        return JSONResponse(
            status_code=500,
            content={"detail": "Internal Server Error", "error": str(exc)},
        )

@app.get("/")
def root():
    return {"message": "AMFT Backend API is running."}

@app.get(f"{settings.API_V1_STR}/health")
def health_check():
    return {"status": "ok", "service": "amft-backend"}

@app.get(f"{settings.API_V1_STR}/version")
def version():
    return {"version": "4.2.1-Stable", "project": settings.PROJECT_NAME}

@app.get(f"{settings.API_V1_STR}/status")
def status():
    return {"status": "operational", "audit_logging": True, "encryption": True}

app.include_router(dashboard.router, prefix=f"{settings.API_V1_STR}/dashboard", tags=["dashboard"])
app.include_router(cases.router, prefix=f"{settings.API_V1_STR}/cases", tags=["cases"])
app.include_router(devices.router, prefix=f"{settings.API_V1_STR}", tags=["devices"])
app.include_router(acquisition.router, prefix=f"{settings.API_V1_STR}/acquisition", tags=["acquisition"])
app.include_router(evidence.router, prefix=f"{settings.API_V1_STR}/evidence", tags=["evidence"])
app.include_router(recovery.router, prefix=f"{settings.API_V1_STR}/recovery", tags=["recovery"])
app.include_router(reports.router, prefix=f"{settings.API_V1_STR}/reports", tags=["reports"])
app.include_router(apk.router, prefix=f"{settings.API_V1_STR}/apk", tags=["apk"])
app.include_router(timeline.router, prefix=f"{settings.API_V1_STR}/timeline", tags=["timeline"])
app.include_router(audit.router, prefix=f"{settings.API_V1_STR}/audit", tags=["audit"])
app.include_router(settings_route.router, prefix=f"{settings.API_V1_STR}/settings", tags=["settings"])
app.include_router(profiling.router, prefix=f"{settings.API_V1_STR}/profiling", tags=["profiling"])
app.include_router(hash.router, prefix=f"{settings.API_V1_STR}/hash", tags=["hash"])
app.include_router(browser.router, prefix=f"{settings.API_V1_STR}/browser", tags=["browser"])
app.include_router(investigation_state.router, prefix=f"{settings.API_V1_STR}/cases", tags=["investigation-state"])
