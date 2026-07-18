"""
Pydantic models for all ADB device-related API responses.
Every field has a sensible default so the application never crashes
when an ADB command produces unexpected or missing output.
"""

from pydantic import BaseModel
from typing import List, Optional


# ──────────────────────────────────────────────
# Device Detection  (GET /devices)
# ──────────────────────────────────────────────

class DetectedDevice(BaseModel):
    serial: str
    status: str                    # "device" | "offline" | "unauthorized" | "no_permissions"
    connection_type: str           # "USB" | "Wi-Fi" | "Unknown"


class DeviceListResponse(BaseModel):
    devices: List[DetectedDevice]
    total: int
    adb_available: bool


# ──────────────────────────────────────────────
# Device Info  (GET /device/info)
# ──────────────────────────────────────────────

class DeviceInfo(BaseModel):
    serial: Optional[str] = None
    manufacturer: Optional[str] = "Unknown"
    model: Optional[str] = "Unknown"
    device_name: Optional[str] = "Unknown"
    android_version: Optional[str] = "Unknown"
    sdk_version: Optional[str] = "Unknown"
    build_number: Optional[str] = "Unknown"
    hardware: Optional[str] = "Unknown"
    security_patch: Optional[str] = "Unknown"
    connected: bool = False


# ──────────────────────────────────────────────
# Battery  (GET /device/battery)
# ──────────────────────────────────────────────

class BatteryInfo(BaseModel):
    level: Optional[int] = None       # 0-100 %
    charging: Optional[bool] = None
    temperature: Optional[float] = None   # Celsius
    health: Optional[str] = "Unknown"
    voltage: Optional[int] = None     # mV
    connected: bool = False


# ──────────────────────────────────────────────
# Storage  (GET /device/storage)
# ──────────────────────────────────────────────

class StoragePartition(BaseModel):
    filesystem: str
    size_gb: Optional[float] = None
    used_gb: Optional[float] = None
    available_gb: Optional[float] = None
    use_percent: Optional[int] = None
    mount_point: str


class StorageInfo(BaseModel):
    partitions: List[StoragePartition] = []
    connected: bool = False


# ──────────────────────────────────────────────
# Packages  (GET /device/packages)
# ──────────────────────────────────────────────

class PackagesInfo(BaseModel):
    total: int = 0
    system_apps: int = 0
    user_apps: int = 0
    packages: List[str] = []
    connected: bool = False


# ──────────────────────────────────────────────
# Combined live summary  (used by Dashboard)
# ──────────────────────────────────────────────

class LiveDeviceSummary(BaseModel):
    connected: bool = False
    serial: Optional[str] = None
    manufacturer: Optional[str] = None
    model: Optional[str] = None
    android_version: Optional[str] = None
    battery_level: Optional[int] = None
    storage_used_gb: Optional[float] = None
    storage_total_gb: Optional[float] = None
    package_count: Optional[int] = None
