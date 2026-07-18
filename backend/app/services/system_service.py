"""
system_service.py
-----------------
Reports the health / availability of ADB and the host environment.
Used for status cards on the Device Acquisition page.
"""

import logging
import shutil

from app.services.adb_service import ADBService, ADBError

logger = logging.getLogger(__name__)

_adb = ADBService(timeout=5)


def get_adb_version() -> dict:
    """
    Return the ADB binary path and version string.
    Returns a dict with ``available`` = False when adb is missing.
    """
    path = shutil.which("adb")
    if not path:
        return {
            "available": False,
            "path": None,
            "version": None,
            "message": "adb not found on PATH. Install Android Platform Tools.",
        }

    try:
        version_output = _adb.run(["version"])
        # First line looks like:  Android Debug Bridge version 1.0.41
        first_line = version_output.splitlines()[0] if version_output else ""
        return {
            "available": True,
            "path": path,
            "version": first_line,
            "message": "ADB is ready.",
        }
    except ADBError as exc:
        logger.error("adb version check failed: %s", exc)
        return {
            "available": False,
            "path": path,
            "version": None,
            "message": str(exc),
        }
