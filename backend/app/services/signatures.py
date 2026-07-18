"""
Forensic File Signatures (Magic Numbers)
Used for raw file carving from unallocated space.
"""

from typing import Dict, Any

SIGNATURES: Dict[str, Dict[str, Any]] = {
    "JPEG": {
        "header": b"\xFF\xD8\xFF",
        "footer": b"\xFF\xD9",
        "extension": ".jpg",
        "mime_type": "image/jpeg"
    },
    "PNG": {
        "header": b"\x89\x50\x4E\x47\x0D\x0A\x1A\x0A",
        "footer": b"\x49\x45\x4E\x44\xAE\x42\x60\x82",
        "extension": ".png",
        "mime_type": "image/png"
    },
    "GIF": {
        "header": b"\x47\x49\x46\x38", # GIF87a or GIF89a
        "footer": b"\x00\x3B",
        "extension": ".gif",
        "mime_type": "image/gif"
    },
    "PDF": {
        "header": b"\x25\x50\x44\x46\x2D",
        "footer": b"\x0A\x25\x45\x4F\x46",
        "extension": ".pdf",
        "mime_type": "application/pdf"
    },
    "MP4": {
        "header": b"\x00\x00\x00\x18\x66\x74\x79\x70",
        "footer": None, # MP4 relies on internal atom size declarations, fallback to max size carving
        "extension": ".mp4",
        "mime_type": "video/mp4",
        "max_size": 50 * 1024 * 1024 # 50 MB fallback
    },
    "ZIP": {
        "header": b"\x50\x4B\x03\x04",
        "footer": b"\x50\x4B\x05\x06",
        "extension": ".zip",
        "mime_type": "application/zip"
    },
    "APK": {
        "header": b"\x50\x4B\x03\x04", # APKs are essentially ZIP archives
        "footer": b"\x50\x4B\x05\x06",
        "extension": ".apk",
        "mime_type": "application/vnd.android.package-archive"
    }
}
