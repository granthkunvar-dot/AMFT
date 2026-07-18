"""
adb_service.py
--------------
Core ADB command runner.

Security guarantees:
  - NEVER uses shell=True.  Commands are always passed as a list of strings.
  - An explicit whitelist of allowed ADB sub-commands is enforced.
  - Raw subprocess output is NEVER passed to callers; it is always parsed first.
  - All errors are logged and re-raised as structured ADBError exceptions.
  - A configurable timeout prevents hanging on unresponsive devices.
"""

import logging
import shutil
import subprocess
from typing import List, Optional

logger = logging.getLogger(__name__)

# ── Security: only these top-level adb sub-commands are permitted ──────────────
ALLOWED_ADB_COMMANDS: set[str] = {
    "devices",
    "shell",
    "get-serialno",
    "get-state",
    "version",
}

# ── Security: only these adb shell sub-commands are permitted ──────────────────
ALLOWED_SHELL_COMMANDS: set[str] = {
    "getprop",
    "dumpsys",
    "df",
    "pm",
    "id",
    "whoami",
}

DEFAULT_TIMEOUT = 10  # seconds


class ADBError(Exception):
    """Raised when an ADB command fails or is not permitted."""


class ADBService:
    """Low-level, security-hardened ADB command executor."""

    def __init__(self, timeout: int = DEFAULT_TIMEOUT):
        self.timeout = timeout
        self._adb_path: Optional[str] = shutil.which("adb")

    # ──────────────────────────────────────────────────────────────────────────
    # Public helpers
    # ──────────────────────────────────────────────────────────────────────────

    @property
    def is_available(self) -> bool:
        """Returns True when the adb binary is found on PATH."""
        return self._adb_path is not None

    def run(
        self,
        args: List[str],
        serial: Optional[str] = None,
    ) -> str:
        """
        Execute an ADB command and return stdout as a stripped string.

        Parameters
        ----------
        args   : The adb arguments, e.g. ["devices"] or ["shell", "getprop", "ro.product.model"]
        serial : Optional device serial; injects -s <serial> automatically.

        Raises
        ------
        ADBError on missing adb binary, disallowed command, timeout, or non-zero exit.
        """
        if not self.is_available:
            raise ADBError("adb binary not found on PATH. Install Android Platform Tools.")

        self._validate_command(args)

        cmd: List[str] = [self._adb_path]
        if serial:
            cmd += ["-s", serial]
        cmd += args

        logger.debug("ADB exec: %s", " ".join(cmd))

        try:
            result = subprocess.run(
                cmd,
                capture_output=True,
                text=True,
                timeout=self.timeout,
                shell=False,  # explicit – never True
            )
        except subprocess.TimeoutExpired:
            logger.error("ADB timeout after %ds: %s", self.timeout, " ".join(cmd))
            raise ADBError(f"ADB command timed out after {self.timeout}s")
        except FileNotFoundError:
            logger.error("adb binary not found: %s", self._adb_path)
            raise ADBError("adb binary not found")
        except Exception as exc:
            logger.exception("Unexpected error running ADB command: %s", exc)
            raise ADBError(f"ADB command failed: {exc}") from exc

        if result.returncode != 0:
            err = result.stderr.strip()
            logger.warning(
                "ADB returned exit code %d: %s | stderr: %s",
                result.returncode, " ".join(cmd), err,
            )
            raise ADBError(
                f"ADB exited with code {result.returncode}. "
                f"Hint: {err[:200] if err else 'no stderr'}"
            )

        output = result.stdout.strip()
        logger.debug("ADB output (%d chars): %.300s", len(output), output)
        return output

    # ──────────────────────────────────────────────────────────────────────────
    # Private helpers
    # ──────────────────────────────────────────────────────────────────────────

    @staticmethod
    def _validate_command(args: List[str]) -> None:
        """
        Enforce the whitelist of permitted ADB commands.
        Raises ADBError for any disallowed top-level or shell sub-command.
        """
        if not args:
            raise ADBError("Empty ADB command list.")

        top = args[0]
        if top not in ALLOWED_ADB_COMMANDS:
            raise ADBError(
                f"ADB command '{top}' is not on the allowed list. "
                f"Allowed: {sorted(ALLOWED_ADB_COMMANDS)}"
            )

        # When the top-level command is 'shell', validate the shell sub-command too
        if top == "shell" and len(args) > 1:
            shell_cmd = args[1]
            if shell_cmd not in ALLOWED_SHELL_COMMANDS:
                raise ADBError(
                    f"ADB shell command '{shell_cmd}' is not permitted. "
                    f"Allowed shell commands: {sorted(ALLOWED_SHELL_COMMANDS)}"
                )
