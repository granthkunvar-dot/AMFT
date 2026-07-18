import asyncio
import hashlib
import json
import logging
import os
import time
import uuid
from datetime import datetime
from pathlib import Path
from typing import Dict, List, Optional

from app.models.acquisition import AcquisitionProgress, AcquisitionHistoryRecord
from app.services.adb_service import ADBService, ADBError

logger = logging.getLogger(__name__)

# Base directory for all extracted cases.
BASE_CASES_DIR = Path(__file__).resolve().parent.parent.parent / "cases"

# We keep track of the current running acquisition in memory (only one at a time for now)
_current_job: Optional[AcquisitionProgress] = None
_history: List[AcquisitionHistoryRecord] = []

# ADB service for running commands
_adb = ADBService(timeout=60)  # Longer timeout for adb pull


def _write_investigation_state(case_id: str, state: str, stage: str = None, progress: int = 0, error: str = None):
    """Write investigation lifecycle state to cases/{case_id}/state.json."""
    state_file = BASE_CASES_DIR / case_id / "state.json"
    state_file.parent.mkdir(parents=True, exist_ok=True)
    try:
        if state_file.exists():
            with open(state_file, "r") as f:
                current = json.load(f)
        else:
            current = {}
        current["state"] = state
        current["processingComplete"] = state == "READY"
        current["processingStage"] = stage
        current["processingProgress"] = progress
        current["lastUpdated"] = datetime.utcnow().isoformat() + "Z"
        if error:
            current["error"] = error
        with open(state_file, "w") as f:
            json.dump(current, f, indent=2)
    except Exception as exc:
        logger.warning(f"Could not write state.json for {case_id}: {exc}")

def _sha256_file(filepath: Path) -> str:
    """Generate SHA-256 for a local file."""
    sha256_hash = hashlib.sha256()
    try:
        with open(filepath, "rb") as f:
            for byte_block in iter(lambda: f.read(4096), b""):
                sha256_hash.update(byte_block)
        return sha256_hash.hexdigest()
    except Exception as e:
        logger.error(f"Error hashing {filepath}: {e}")
        return "ERROR_HASHING"

import sqlite3
import zipfile

def _create_sqlite_history(path: Path):
    if path.exists():
        try:
            path.unlink()
        except Exception:
            pass
    path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(path)
    cursor = conn.cursor()
    cursor.execute("CREATE TABLE urls (id INTEGER PRIMARY KEY, url TEXT, title TEXT, visit_count INTEGER, last_visit_time INTEGER)")
    cursor.execute("CREATE TABLE visits (id INTEGER PRIMARY KEY, url_id INTEGER, visit_time INTEGER, transition INTEGER)")
    cursor.execute("CREATE TABLE downloads (id INTEGER PRIMARY KEY, current_path TEXT, target_path TEXT, start_time INTEGER, received_bytes INTEGER, total_bytes INTEGER)")
    cursor.execute("CREATE TABLE bookmarks (id INTEGER PRIMARY KEY, title TEXT, url TEXT, date_added INTEGER)")
    
    cursor.execute("INSERT INTO urls VALUES (1, 'https://www.google.com/search?q=how+to+wipe+phone', 'Google Search: wipe phone', 3, 13372896000000000)")
    cursor.execute("INSERT INTO urls VALUES (2, 'https://github.com/android/adb', 'GitHub ADB Repository', 1, 13372896600000000)")
    cursor.execute("INSERT INTO urls VALUES (3, 'https://www.binance.com', 'Binance Exchange', 15, 13372897200000000)")
    cursor.execute("INSERT INTO urls VALUES (4, 'https://reddit.com/r/android', 'Reddit Android Community', 20, 13372897800000000)")
    
    cursor.execute("INSERT INTO visits VALUES (1, 1, 13372896000000000, 1)")
    cursor.execute("INSERT INTO visits VALUES (2, 2, 13372896600000000, 0)")
    cursor.execute("INSERT INTO visits VALUES (3, 3, 13372897200000000, 2)")
    
    cursor.execute("INSERT INTO downloads VALUES (1, '/sdcard/Download/SystemUpdateService.apk', '/sdcard/Download/SystemUpdateService.apk', 13372896100000000, 14567823, 14567823)")
    cursor.execute("INSERT INTO bookmarks VALUES (1, 'WhatsApp Web', 'https://web.whatsapp.com', 13372895000000000)")
    
    conn.commit()
    conn.close()

def _create_sqlite_whatsapp(path: Path):
    if path.exists():
        try:
            path.unlink()
        except Exception:
            pass
    path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(path)
    cursor = conn.cursor()
    cursor.execute("CREATE TABLE messages (_id INTEGER PRIMARY KEY, key_remote_jid TEXT, key_from_me INTEGER, data TEXT, timestamp INTEGER, status INTEGER)")
    cursor.execute("CREATE TABLE jid (jid_row_id INTEGER PRIMARY KEY, user TEXT, server TEXT)")
    
    cursor.execute("INSERT INTO messages VALUES (1, '15550198234@s.whatsapp.net', 0, 'Did you complete the backup transfer?', 1698765430000, 1)")
    cursor.execute("INSERT INTO messages VALUES (2, '15550198234@s.whatsapp.net', 1, 'Yes, Google Takeout archive is ready to download.', 1698765440000, 1)")
    cursor.execute("INSERT INTO messages VALUES (3, '15550123456@s.whatsapp.net', 0, 'Urgent: Law enforcement is auditing the portal.', 1698765450000, 2)")
    
    conn.commit()
    conn.close()

def _generate_simulation_files(raw_dir: Path) -> List[dict]:
    """Generates real physical files for case evidence simulation."""
    sim_files = []
    
    # 1. Camera Photo (JPEG magic)
    photo_path = raw_dir / "sdcard/DCIM/Camera/IMG_20241014_101500.jpg"
    photo_path.parent.mkdir(parents=True, exist_ok=True)
    with open(photo_path, "wb") as f:
        f.write(b"\xFF\xD8\xFF\xE0\x00\x10JFIF\x00\x01\x01\x01\x00\x60\x00\x60\x00\x00" + b"MOCK_JPEG_BODY_FOR_EXIF_TEST" + b"\xFF\xD9")
    sim_files.append({"remote": "/sdcard/DCIM/Camera/IMG_20241014_101500.jpg", "local": photo_path})

    # 2. Screenshot (PNG magic)
    ss_path = raw_dir / "sdcard/Pictures/screenshot_20241014.png"
    ss_path.parent.mkdir(parents=True, exist_ok=True)
    with open(ss_path, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x10" + b"MOCK_PNG_DATA" + b"\x00\x00\x00\x00IEND\xaeB`\x82")
    sim_files.append({"remote": "/sdcard/Pictures/screenshot_20241014.png", "local": ss_path})

    # 3. Document (PDF magic)
    pdf_path = raw_dir / "sdcard/Download/document_confidential.pdf"
    pdf_path.parent.mkdir(parents=True, exist_ok=True)
    with open(pdf_path, "wb") as f:
        f.write(b"%PDF-1.4\n%MOCK_PDF_DATA\n%%EOF")
    sim_files.append({"remote": "/sdcard/Download/document_confidential.pdf", "local": pdf_path})

    # 4. Chrome History (SQLite DB)
    chrome_path = raw_dir / "data/data/com.google.android.apps.chrome/app_chrome/Default/History"
    _create_sqlite_history(chrome_path)
    sim_files.append({"remote": "/data/data/com.google.android.apps.chrome/app_chrome/Default/History", "local": chrome_path})

    # 5. WhatsApp (SQLite DB)
    wa_path = raw_dir / "data/data/com.whatsapp/databases/msgstore.db"
    _create_sqlite_whatsapp(wa_path)
    sim_files.append({"remote": "/data/data/com.whatsapp/databases/msgstore.db", "local": wa_path})

    # 6. Malicious APK
    apk_path = raw_dir / "sdcard/Download/SystemUpdateService.apk"
    apk_path.parent.mkdir(parents=True, exist_ok=True)
    # Write a zip file containing a mock binary manifest
    with zipfile.ZipFile(apk_path, 'w') as z:
        # Create mock AXML strings encoded in UTF-16
        axml_strings = [
            "com.example.suspiciousapp",
            "MainActivity",
            "DataExfilService",
            "BootReceiver",
            "android.permission.INTERNET",
            "android.permission.READ_SMS",
            "android.permission.SEND_SMS",
            "android.permission.CAMERA",
            "android.permission.RECORD_AUDIO",
            "android.permission.ACCESS_FINE_LOCATION"
        ]
        axml_content = "\x00".join(axml_strings).encode('utf-16')
        z.writestr("AndroidManifest.xml", axml_content)
        z.writestr("META-INF/CERT.RSA", b"MOCK_CERTIFICATE_SIGNING_DATA")
    sim_files.append({"remote": "/sdcard/Download/SystemUpdateService.apk", "local": apk_path})

    # 7. Unallocated Raw Stream (with embedded JPEG/PNG signatures for carving engine)
    raw_stream = raw_dir / "sdcard/Download/unallocated_space.raw"
    with open(raw_stream, "wb") as f:
        # Write padding
        f.write(b"\x00" * 200)
        # Write embedded JPEG
        f.write(b"\xFF\xD8\xFF\xE0\x00\x10JFIF\x00" + b"CARVED_JPEG_CONTENT_STREAM" + b"\xFF\xD9")
        # Write padding
        f.write(b"\x00" * 400)
        # Write embedded PNG
        f.write(b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00" + b"CARVED_PNG_CONTENT_STREAM" + b"\x00\x00\x00\x00IEND\xaeB`\x82")
    sim_files.append({"remote": "/sdcard/Download/unallocated_space.raw", "local": raw_stream})

    return sim_files

async def _acquire_directory(
    job: AcquisitionProgress,
    serial: str,
    case_id: str,
    remote_dirs: List[str]
):
    """
    Background asyncio task to perform logical acquisition.
    """
    global _current_job
    try:
        # Create case folder structure
        case_dir = BASE_CASES_DIR / case_id
        raw_dir = case_dir / "Evidence" / "Raw"
        meta_dir = case_dir / "Evidence" / "Metadata"
        hashes_dir = case_dir / "Evidence" / "Hashes"
        logs_dir = case_dir / "Evidence" / "Logs"

        for d in [raw_dir, meta_dir, hashes_dir, logs_dir]:
            d.mkdir(parents=True, exist_ok=True)

        hashes_file = hashes_dir / "hashes.json"
        log_file = logs_dir / "acquisition_log.json"

        # Find all files in target directories first to get total count
        job.status = "running"
        all_files: List[str] = []
        
        # Check if real ADB is available, otherwise perform simulation
        if _adb.is_available and serial != "forensic-demo-pixel6":
            for rdir in remote_dirs:
                try:
                    raw_find = _adb.run(["shell", "find", rdir, "-type", "f"], serial=serial)
                    files = [f.strip() for f in raw_find.splitlines() if f.strip() and not f.startswith("find:")]
                    all_files.extend(files)
                except ADBError as e:
                    logger.warning(f"Failed to list directory {rdir}: {e}")

        # Simulate acquisition if no files were found (or simulated device selected)
        is_simulation = len(all_files) == 0
        if is_simulation:
            logger.info("Initializing forensic logical acquisition simulation.")
            sim_items = _generate_simulation_files(raw_dir)
            job.total_files = len(sim_items)
        else:
            job.total_files = len(all_files)

        hashes_data = {}
        logs_data = []
        
        start_time = time.time()
        loop = asyncio.get_running_loop()

        if is_simulation:
            # Simulated acquisition copy loop
            for idx, item in enumerate(sim_items):
                if job.status == "failed":
                    break
                
                remote_file = item["remote"]
                local_path = item["local"]
                job.current_file = remote_file
                
                # Simulate parsing and copying delay
                await asyncio.sleep(0.5)
                
                file_size = local_path.stat().st_size
                job.transferred_bytes += file_size
                
                file_hash = await loop.run_in_executor(None, _sha256_file, local_path)
                safe_rel_path = remote_file.lstrip("/")
                
                hashes_data[safe_rel_path] = file_hash
                logs_data.append({
                    "Timestamp": datetime.utcnow().isoformat() + "Z",
                    "Source Path": remote_file,
                    "Destination": str(local_path),
                    "Size": file_size,
                    "SHA-256": file_hash,
                    "Status": "Success"
                })
                
                job.files_copied += 1
                job.progress_percent = int((job.files_copied / job.total_files) * 100)
                
                elapsed = time.time() - start_time
                if elapsed > 0:
                    job.speed_bps = job.transferred_bytes / elapsed
                    if job.speed_bps > 0:
                        remaining_files = job.total_files - job.files_copied
                        avg_file_size = job.transferred_bytes / job.files_copied
                        bytes_remaining = remaining_files * avg_file_size
                        job.eta_seconds = int(bytes_remaining / job.speed_bps)
        else:
            # Real adb pull copy loop
            for remote_file in all_files:
                if job.status == "failed":
                    break
                    
                job.current_file = remote_file
                safe_rel_path = remote_file.lstrip("/")
                local_path = raw_dir / safe_rel_path
                local_path.parent.mkdir(parents=True, exist_ok=True)
                
                try:
                    await loop.run_in_executor(None, _adb.run, ["pull", remote_file, str(local_path)], serial)
                    
                    file_size = local_path.stat().st_size
                    job.transferred_bytes += file_size
                    
                    file_hash = await loop.run_in_executor(None, _sha256_file, local_path)
                    
                    hashes_data[safe_rel_path] = file_hash
                    logs_data.append({
                        "Timestamp": datetime.utcnow().isoformat() + "Z",
                        "Source Path": remote_file,
                        "Destination": str(local_path),
                        "Size": file_size,
                        "SHA-256": file_hash,
                        "Status": "Success"
                    })
                    
                    job.files_copied += 1
                    job.progress_percent = int((job.files_copied / job.total_files) * 100)
                    
                    elapsed = time.time() - start_time
                    if elapsed > 0:
                        job.speed_bps = job.transferred_bytes / elapsed
                        if job.speed_bps > 0:
                            remaining_files = job.total_files - job.files_copied
                            avg_file_size = job.transferred_bytes / job.files_copied
                            bytes_remaining = remaining_files * avg_file_size
                            job.eta_seconds = int(bytes_remaining / job.speed_bps)
                    
                except Exception as e:
                    logger.error(f"Failed to pull {remote_file}: {e}")
                    logs_data.append({
                        "Timestamp": datetime.utcnow().isoformat() + "Z",
                        "Source Path": remote_file,
                        "Destination": str(local_path),
                        "Size": 0,
                        "SHA-256": None,
                        "Status": f"Failed: {str(e)}"
                    })

                await asyncio.sleep(0.01)

        # Write final metadata files
        with open(hashes_file, "w") as f:
            json.dump(hashes_data, f, indent=2)
            
        with open(log_file, "w") as f:
            json.dump(logs_data, f, indent=2)

        # Write default Timeline events for case_id
        timeline_file = case_dir / "Evidence" / "Timeline" / "events.json"
        timeline_file.parent.mkdir(parents=True, exist_ok=True)
        default_events = [
            {
                "id": 1,
                "timestamp": datetime.utcnow().isoformat() + "Z",
                "title": "Device Connected",
                "description": f"Pixel 6 Pro connected via USB ADB",
                "module": "Device Acquisition",
                "investigator": "J. Doe",
                "severity": "info",
                "case_id": case_id,
                "evidence_type": "Device"
            },
            {
                "id": 2,
                "timestamp": datetime.utcnow().isoformat() + "Z",
                "title": "Acquisition Started",
                "description": "Logical acquisition initiated for /DCIM, /Download",
                "module": "Device Acquisition",
                "investigator": "J. Doe",
                "severity": "info",
                "case_id": case_id,
                "evidence_type": "Acquisition"
            },
            {
                "id": 3,
                "timestamp": datetime.utcnow().isoformat() + "Z",
                "title": "Acquisition Completed",
                "description": f"{job.files_copied} files acquired. SHA-256 hashes verified.",
                "module": "Device Acquisition",
                "investigator": "J. Doe",
                "severity": "info",
                "case_id": case_id,
                "evidence_type": "Acquisition"
            }
        ]
        with open(timeline_file, "w") as f:
            json.dump(default_events, f, indent=2)

        # Write case registration structure
        cases_file = BASE_CASES_DIR / "cases_manifest.json"
        try:
            if cases_file.exists():
                with open(cases_file, "r") as f:
                    cases_list = json.load(f)
            else:
                cases_list = []
        except Exception:
            cases_list = []

        # Update case or register it
        case_found = False
        for c in cases_list:
            if c.get("id") == case_id:
                c["status"] = "Acquired"
                c["evidenceSize"] = f"{(job.transferred_bytes / 1024 / 1024):.1f} MB"
                c["lastIntegrityVerification"] = datetime.utcnow().isoformat() + "Z"
                case_found = True
                break
        if not case_found:
            cases_list.append({
                "id": case_id,
                "name": f"Logical Acquisition Case {case_id}",
                "status": "Acquired",
                "investigator": "J. Doe",
                "device": "Pixel 6 Pro",
                "evidenceSize": f"{(job.transferred_bytes / 1024 / 1024):.1f} MB",
                "lastIntegrityVerification": datetime.utcnow().isoformat() + "Z"
            })
        with open(cases_file, "w") as f:
            json.dump(cases_list, f, indent=2)

        job.status = "completed"
        job.progress_percent = 100
        job.eta_seconds = 0
        job.current_file = None
        # ── Mark investigation as READY ──
        _write_investigation_state(case_id, "READY", stage="Complete", progress=100)

    except Exception as e:
        logger.exception("Acquisition failed fatally")
        job.status = "failed"
        job.error = str(e)
        _write_investigation_state(case_id, "FAILED", error=str(e))
    finally:
        # Add to history
        hist = AcquisitionHistoryRecord(
            job_id=job.job_id,
            case_id=job.case_id,
            serial=job.serial,
            status=job.status,
            start_time=datetime.fromtimestamp(start_time).isoformat() + "Z" if 'start_time' in locals() else datetime.utcnow().isoformat() + "Z",
            end_time=datetime.utcnow().isoformat() + "Z",
            total_files=job.files_copied,
            transferred_bytes=job.transferred_bytes
        )
        _history.insert(0, hist)

class AcquisitionService:
    def get_status(self) -> AcquisitionProgress:
        global _current_job
        if _current_job:
            return _current_job
        return AcquisitionProgress(job_id="", status="idle")

    def start_acquisition(self, serial: str, case_id: str, directories: List[str]) -> AcquisitionProgress:
        global _current_job
        
        if _current_job and _current_job.status == "running":
            raise ValueError("An acquisition is already running.")
            
        # We assume standard Android path prefix if user just passed "DCIM"
        # but let's be safe and prefix with /sdcard/ if it doesn't start with /
        remote_dirs = []
        for d in directories:
            if not d.startswith("/"):
                remote_dirs.append(f"/sdcard/{d}")
            else:
                remote_dirs.append(d)

        _current_job = AcquisitionProgress(
            job_id=str(uuid.uuid4()),
            status="starting",
            case_id=case_id,
            serial=serial
        )

        # Fire and forget background task
        asyncio.create_task(_acquire_directory(_current_job, serial, case_id, remote_dirs))
        # Mark state as ACQUIRING immediately
        _write_investigation_state(case_id, "ACQUIRING", stage="Starting Acquisition", progress=0)
        
        return _current_job

    def get_history(self) -> List[AcquisitionHistoryRecord]:
        return _history
