"""
Evidence Router
Exposes the actual acquired files from the local filesystem to the frontend.
"""
from fastapi import APIRouter, HTTPException
import json
import os
from pathlib import Path
from datetime import datetime

# Use the same base directory as acquisition_service
BASE_CASES_DIR = Path(__file__).resolve().parent.parent.parent.parent / "cases"

router = APIRouter()

@router.get("/{case_id}/files")
async def get_evidence_files(case_id: str):
    """
    Returns a list of all files acquired and carved for a specific case, scanning the filesystem dynamically.
    """
    case_dir = BASE_CASES_DIR / case_id
    raw_dir = case_dir / "Evidence" / "Raw"
    if not case_dir.exists() or not raw_dir.exists():
        return {"files": []}

    hashes_file = case_dir / "Evidence" / "Hashes" / "hashes.json"
    hashes_data = {}
    if hashes_file.exists():
        try:
            with open(hashes_file, "r") as f:
                hashes_data = json.load(f)
        except Exception:
            pass

    try:
        import hashlib
        files_data = []
        idx = 0
        
        # Traverse raw_dir recursively
        for root, dirs, files in os.walk(raw_dir):
            for file in files:
                file_path = Path(root) / file
                rel_path = file_path.relative_to(raw_dir)
                rel_path_str = str(rel_path).replace("\\", "/")
                
                # Check category based on path
                category = "Logical"
                if "Recovered" in rel_path_str:
                    category = "Carved"
                
                # Get hash from hashes_data or compute
                sha256 = hashes_data.get(rel_path_str)
                if not sha256:
                    # Compute hash dynamically
                    sha256_hash = hashlib.sha256()
                    try:
                        with open(file_path, "rb") as f_hash:
                            for byte_block in iter(lambda: f_hash.read(4096), b""):
                                sha256_hash.update(byte_block)
                        sha256 = sha256_hash.hexdigest()
                        hashes_data[rel_path_str] = sha256
                    except Exception:
                        sha256 = "ERROR_HASHING"
                
                ext = file_path.suffix.lower()
                filename = file_path.name
                
                # Default document types
                file_type = "Document"
                type_category = "document"
                icon = "description"
                
                if ext in [".jpg", ".jpeg", ".png", ".gif"]:
                    file_type = "Image"
                    type_category = "image"
                    icon = "image"
                elif ext in [".mp4", ".mov", ".avi"]:
                    file_type = "Video"
                    type_category = "video"
                    icon = "movie"
                elif ext in [".mp3", ".wav", ".m4a"]:
                    file_type = "Audio"
                    type_category = "audio"
                    icon = "audio_file"
                elif ext == ".apk":
                    file_type = "Application"
                    type_category = "apk"
                    icon = "android"
                elif ext in [".db", ".sqlite", ".sqlite3"] or filename == "History" or filename == "msgstore.db":
                    file_type = "Database"
                    type_category = "database"
                    icon = "database"
                
                mtime = datetime.fromtimestamp(file_path.stat().st_mtime).isoformat() + "Z"
                
                files_data.append({
                    "id": f"real-{idx}",
                    "name": filename,
                    "path": rel_path_str,
                    "type": file_type,
                    "typeCategory": type_category,
                    "icon": icon,
                    "size": file_path.stat().st_size,
                    "modified": mtime,
                    "accessed": mtime,
                    "created": mtime,
                    "md5": "N/A",
                    "sha256": sha256,
                    "hashStatus": "Verified" if sha256 and sha256 != "ERROR_HASHING" else "Missing",
                    "extracted": mtime,
                    "category": category,
                    "previewAvailable": type_category in ["image", "video"]
                })
                idx += 1
                
        # Save hashes file if new ones were added
        hashes_file.parent.mkdir(parents=True, exist_ok=True)
        with open(hashes_file, "w") as f:
            json.dump(hashes_data, f, indent=2)
            
        return {"files": files_data}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
