from fastapi import APIRouter, Depends
from app.models.dashboard import DashboardData
from app.services.dashboard import DashboardService

from pathlib import Path
import json
import sqlite3

router = APIRouter()

def get_dashboard_service() -> DashboardService:
    return DashboardService()

@router.get("/", response_model=DashboardData)
async def get_dashboard(service: DashboardService = Depends(get_dashboard_service)):
    """
    Retrieve all dashboard metrics, timeline events, and chart data.
    """
    return await service.get_dashboard_data()

@router.get("/search")
async def global_search(q: str = "", case_id: str = "23-AF-0912"):
    """
    Performs a global search query across cases, files, and browser database records.
    """
    query = q.lower().strip()
    results = {
        "cases": [],
        "files": [],
        "history": []
    }
    
    if not query:
        return results

    base_dir = Path(__file__).resolve().parent.parent.parent.parent / "cases"
    
    # 1. Search Cases Manifest
    manifest_file = base_dir / "cases_manifest.json"
    if manifest_file.exists():
        try:
            with open(manifest_file, "r") as f:
                cases = json.load(f)
            for c in cases:
                if query in c.get("id", "").lower() or query in c.get("name", "").lower():
                    results["cases"].append(c)
        except Exception:
            pass
            
    # 2. Search Acquired Files (from hashes.json)
    hashes_file = base_dir / case_id / "Evidence" / "Hashes" / "hashes.json"
    if hashes_file.exists():
        try:
            with open(hashes_file, "r") as f:
                hashes = json.load(f)
            for rel_path, file_hash in hashes.items():
                if query in rel_path.lower() or query in file_hash.lower():
                    results["files"].append({
                        "path": rel_path,
                        "hash": file_hash,
                        "case_id": case_id
                    })
        except Exception:
            pass

    # 3. Search Chrome history SQLite database
    db_path = base_dir / case_id / "Evidence" / "Raw" / "data/data/com.google.android.apps.chrome/app_chrome/Default/History"
    if db_path.exists():
        try:
            conn = sqlite3.connect(str(db_path))
            cursor = conn.cursor()
            cursor.execute("SELECT url, title, last_visit_time FROM urls WHERE url LIKE ? OR title LIKE ?", (f"%{query}%", f"%{query}%"))
            rows = cursor.fetchall()
            for r in rows:
                url, title, visit_time = r
                results["history"].append({
                    "url": url,
                    "title": title or url,
                    "timestamp": visit_time
                })
            conn.close()
        except Exception:
            pass

    return results
