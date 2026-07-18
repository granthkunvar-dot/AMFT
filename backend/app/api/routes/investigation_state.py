"""
Investigation State Router
--------------------------
Manages per-case investigation lifecycle state stored in cases/{case_id}/state.json.

States:
  WAITING_FOR_EVIDENCE  – Case exists, no evidence acquired yet
  ACQUIRING             – Acquisition is running
  PROCESSING            – Post-acquisition processing pipeline running
  READY                 – All processing complete, analysis modules unlocked
  FAILED                – Acquisition or processing failed
"""
from fastapi import APIRouter, HTTPException
from pathlib import Path
import json
import os

router = APIRouter()

BASE_CASES_DIR = Path(__file__).resolve().parent.parent.parent.parent / "cases"

VALID_STATES = {"WAITING_FOR_EVIDENCE", "ACQUIRING", "PROCESSING", "READY", "FAILED"}

DEFAULT_STATE = {
    "state": "WAITING_FOR_EVIDENCE",
    "evidenceCount": 0,
    "hasChrome": False,
    "hasMedia": False,
    "hasApk": False,
    "hasWhatsapp": False,
    "hasTimeline": False,
    "hasTakeout": False,
    "processingComplete": False,
    "processingStage": None,
    "processingProgress": 0,
    "lastUpdated": None,
    "error": None,
}


def _state_file(case_id: str) -> Path:
    return BASE_CASES_DIR / case_id / "state.json"


def _read_state(case_id: str) -> dict:
    f = _state_file(case_id)
    if f.exists():
        try:
            with open(f, "r") as fp:
                data = json.load(fp)
                # Merge with defaults to handle missing keys from older state files
                merged = {**DEFAULT_STATE, **data}
                return merged
        except Exception:
            pass
    return dict(DEFAULT_STATE)


def _write_state(case_id: str, data: dict):
    f = _state_file(case_id)
    f.parent.mkdir(parents=True, exist_ok=True)
    with open(f, "w") as fp:
        json.dump(data, fp, indent=2)


def _scan_artifacts(case_id: str, state: dict) -> dict:
    """
    Scan the filesystem for evidence artifacts and update the state dict in-place.
    Returns the updated state.
    """
    raw_dir = BASE_CASES_DIR / case_id / "Evidence" / "Raw"
    timeline_file = BASE_CASES_DIR / case_id / "Evidence" / "Timeline" / "events.json"
    takeout_profile_file = BASE_CASES_DIR / case_id / "Evidence" / "Metadata" / "takeout_profile.json"

    has_takeout = takeout_profile_file.exists()
    has_timeline = timeline_file.exists()

    if not raw_dir.exists():
        state["evidenceCount"] = 0
        state["hasChrome"] = False
        state["hasMedia"] = False
        state["hasApk"] = False
        state["hasWhatsapp"] = False
        state["hasTimeline"] = has_timeline
        state["hasTakeout"] = has_takeout
        return state

    image_exts = {".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp"}
    video_exts = {".mp4", ".mov", ".avi", ".mkv", ".3gp"}
    media_exts = image_exts | video_exts

    total = 0
    has_chrome = False
    has_media = False
    has_apk = False
    has_whatsapp = False

    try:
        for root, _dirs, files in os.walk(raw_dir):
            for fname in files:
                total += 1
                fpath = Path(root) / fname
                ext = fpath.suffix.lower()
                name_lower = fname.lower()

                if ext in media_exts:
                    has_media = True
                if ext == ".apk":
                    has_apk = True
                if name_lower in ("history",) or (ext in (".db", ".sqlite", ".sqlite3") and "chrome" in str(fpath).lower()):
                    has_chrome = True
                if name_lower in ("msgstore.db", "msgstore-wal.db"):
                    has_whatsapp = True
    except Exception:
        pass

    state["evidenceCount"] = total
    state["hasChrome"] = has_chrome
    state["hasMedia"] = has_media
    state["hasApk"] = has_apk
    state["hasWhatsapp"] = has_whatsapp
    state["hasTimeline"] = has_timeline
    state["hasTakeout"] = has_takeout
    return state


@router.get("/{case_id}/state")
async def get_investigation_state(case_id: str):
    """
    Returns the current investigation lifecycle state + artifact flags for a case.
    Artifact flags are always computed live from the filesystem.
    """
    case_dir = BASE_CASES_DIR / case_id
    if not case_dir.exists():
        raise HTTPException(status_code=404, detail=f"Case '{case_id}' not found")

    state = _read_state(case_id)
    state = _scan_artifacts(case_id, state)

    # Auto-promote: if evidence exists and state is still WAITING_FOR_EVIDENCE, bump to READY
    if state["state"] == "WAITING_FOR_EVIDENCE" and state["evidenceCount"] > 0:
        state["state"] = "READY"
        state["processingComplete"] = True
        _write_state(case_id, state)

    return state


@router.patch("/{case_id}/state")
async def update_investigation_state(case_id: str, body: dict):
    """
    Partial update of a case's investigation state.
    Only 'state', 'processingStage', 'processingProgress', 'error' can be set externally.
    Artifact flags are always re-derived from the filesystem.
    """
    case_dir = BASE_CASES_DIR / case_id
    if not case_dir.exists():
        raise HTTPException(status_code=404, detail=f"Case '{case_id}' not found")

    new_state_val = body.get("state")
    if new_state_val and new_state_val not in VALID_STATES:
        raise HTTPException(status_code=400, detail=f"Invalid state '{new_state_val}'")

    current = _read_state(case_id)

    if new_state_val:
        current["state"] = new_state_val
    if "processingStage" in body:
        current["processingStage"] = body["processingStage"]
    if "processingProgress" in body:
        current["processingProgress"] = body["processingProgress"]
    if "error" in body:
        current["error"] = body["error"]
    if new_state_val == "READY":
        current["processingComplete"] = True
    if new_state_val == "FAILED":
        current["processingComplete"] = False

    from datetime import datetime
    current["lastUpdated"] = datetime.utcnow().isoformat() + "Z"

    # Re-scan artifacts
    current = _scan_artifacts(case_id, current)
    _write_state(case_id, current)
    return current


@router.post("/{case_id}/state/initialize")
async def initialize_case_state(case_id: str):
    """
    Initialize a fresh state.json for a new case. Safe to call multiple times.
    """
    case_dir = BASE_CASES_DIR / case_id
    case_dir.mkdir(parents=True, exist_ok=True)

    state = _read_state(case_id)
    # Only reset if there's no evidence yet
    if state["evidenceCount"] == 0 and state["state"] == "WAITING_FOR_EVIDENCE":
        _write_state(case_id, state)
    return state
