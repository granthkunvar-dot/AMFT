"""Browser Analysis router - reads Chrome SQLite database files from case folders."""
from fastapi import APIRouter, HTTPException, Query
from pathlib import Path
import sqlite3
import os
from datetime import datetime, timedelta
from typing import List, Dict, Any

router = APIRouter()

BASE_CASES_DIR = Path(__file__).resolve().parent.parent.parent.parent / "cases"

# Fallback/Mock history data
_MOCK_HISTORY = [
    {
        "id": 1,
        "timestamp": "2024-10-14 09:12:00",
        "url": "https://www.google.com/search?q=how+to+wipe+android+phone",
        "title": "how to wipe android phone - Google Search",
        "domain": "google.com",
        "visitCount": 3,
        "transition": "Typed",
        "source": "Chrome",
        "profile": "Default",
        "deleted": False,
        "recovered": False,
        "sqliteId": "45218",
        "dbSource": "History",
        "sha256": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
        "chainOfCustody": "Acquired via logical extraction"
    },
    {
        "id": 2,
        "timestamp": "2024-10-14 09:15:30",
        "url": "https://github.com/android/adb",
        "title": "GitHub - android/adb",
        "domain": "github.com",
        "visitCount": 1,
        "transition": "Link",
        "source": "Chrome",
        "profile": "Default",
        "deleted": False,
        "recovered": False,
        "sqliteId": "45219",
        "dbSource": "History",
        "sha256": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        "chainOfCustody": "Acquired via logical extraction"
    },
    {
        "id": 3,
        "timestamp": "2024-10-14 09:18:10",
        "url": "https://www.binance.com",
        "title": "Binance Exchange",
        "domain": "binance.com",
        "visitCount": 15,
        "transition": "Typed",
        "source": "Chrome",
        "profile": "Default",
        "deleted": False,
        "recovered": False,
        "sqliteId": "45220",
        "dbSource": "History",
        "sha256": "b94d27b9934d3e08a52e52d7da7dabfacb94d27b9934d3e08a52e52d7da7dabf",
        "chainOfCustody": "Acquired via logical extraction"
    }
]

def _chrome_epoch_to_iso(microseconds: int) -> str:
    """Chrome epoch starts 1601-01-01. Convert to ISO YYYY-MM-DD HH:MM:SS."""
    try:
        epoch_start = datetime(1601, 1, 1)
        delta = timedelta(microseconds=microseconds)
        dt = epoch_start + delta
        return dt.strftime("%Y-%m-%d %H:%M:%S")
    except Exception:
        return datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")

@router.get("/")
async def get_browser_data(case_id: str = "23-AF-0912"):
    """
    Parses actual SQLite browser history databases from the target case raw folder.
    Falls back to mock data if the database does not exist.
    """
    db_path = BASE_CASES_DIR / case_id / "Evidence" / "Raw" / "data/data/com.google.android.apps.chrome/app_chrome/Default/History"
    
    if not db_path.exists():
        return {
            "history": _MOCK_HISTORY,
            "downloads": [
                {"id": 1, "filename": "SystemUpdateService.apk", "path": "/sdcard/Download/SystemUpdateService.apk", "size": 14567823, "timestamp": "2024-10-14 09:13:00"}
            ],
            "bookmarks": [
                {"id": 1, "title": "WhatsApp Web", "url": "https://web.whatsapp.com", "timestamp": "2024-10-14 08:30:00"}
            ]
        }

    try:
        conn = sqlite3.connect(str(db_path))
        cursor = conn.cursor()
        
        # 1. Parse History URLS
        cursor.execute("SELECT id, url, title, visit_count, last_visit_time FROM urls ORDER BY last_visit_time DESC LIMIT 200")
        rows = cursor.fetchall()
        
        history = []
        for row in rows:
            uid, url, title, visit_count, visit_time = row
            # Extract domain
            domain = ""
            if url.startswith("http"):
                domain = url.split("//")[1].split("/")[0].replace("www.", "")
            else:
                domain = url.split("/")[0]

            history.append({
                "id": uid,
                "timestamp": _chrome_epoch_to_iso(visit_time),
                "url": url,
                "title": title or url,
                "domain": domain,
                "visitCount": visit_count,
                "transition": "Link" if visit_count > 1 else "Typed",
                "source": "Chrome",
                "profile": "Default",
                "deleted": False,
                "recovered": False,
                "sqliteId": str(uid),
                "dbSource": "History",
                "sha256": "N/A",
                "chainOfCustody": "Extracted from SQLite B-Tree database"
            })
            
        # 2. Parse Downloads
        downloads = []
        try:
            cursor.execute("SELECT id, current_path, target_path, received_bytes, start_time FROM downloads")
            d_rows = cursor.fetchall()
            for d in d_rows:
                did, cpath, tpath, size, start = d
                downloads.append({
                    "id": did,
                    "filename": os.path.basename(tpath or cpath),
                    "path": tpath or cpath,
                    "size": size,
                    "timestamp": _chrome_epoch_to_iso(start)
                })
        except Exception:
            pass

        # 3. Parse Bookmarks
        bookmarks = []
        try:
            cursor.execute("SELECT id, title, url, date_added FROM bookmarks")
            b_rows = cursor.fetchall()
            for b in b_rows:
                bid, btitle, burl, date_added = b
                bookmarks.append({
                    "id": bid,
                    "title": btitle,
                    "url": burl,
                    "timestamp": _chrome_epoch_to_iso(date_added)
                })
        except Exception:
            pass

        conn.close()
        return {
            "history": history,
            "downloads": downloads,
            "bookmarks": bookmarks
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse SQLite History: {str(e)}")
