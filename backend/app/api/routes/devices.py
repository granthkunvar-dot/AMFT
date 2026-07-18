"""
API Router for all device-related endpoints.

Endpoints
---------
GET  /api/v1/devices              – list all connected ADB devices
GET  /api/v1/device/info          – full device properties (getprop)
GET  /api/v1/device/battery       – battery status (dumpsys battery)
GET  /api/v1/device/storage       – storage partitions (df)
GET  /api/v1/device/packages      – installed packages (pm list packages)
GET  /api/v1/device/summary       – lightweight combined summary for Dashboard
GET  /api/v1/device/adb-status    – ADB binary availability check
"""

from fastapi import APIRouter, Query
from typing import Optional

from app.models.device import (
    DeviceListResponse,
    DeviceInfo,
    BatteryInfo,
    StorageInfo,
    PackagesInfo,
    LiveDeviceSummary,
)
import app.services.device_service as ds
import app.services.system_service as ss

router = APIRouter()


@router.get("/devices", response_model=DeviceListResponse)
async def list_devices():
    """
    Detect all Android devices currently recognised by ADB.
    Returns serial number, status, and connection type for each.
    """
    return ds.get_devices()


@router.get("/device/info", response_model=DeviceInfo)
async def device_info(serial: Optional[str] = Query(default=None)):
    """
    Retrieve hardware and OS properties from the first (or specified) device.
    Uses `adb shell getprop` internally.
    """
    return ds.get_device_info(serial=serial)


@router.get("/device/battery", response_model=BatteryInfo)
async def device_battery(serial: Optional[str] = Query(default=None)):
    """
    Return battery level, charging state, temperature, health, and voltage.
    Uses `adb shell dumpsys battery` internally.
    """
    return ds.get_battery_info(serial=serial)


@router.get("/device/storage", response_model=StorageInfo)
async def device_storage(serial: Optional[str] = Query(default=None)):
    """
    Return internal storage partitions with used / available space.
    Uses `adb shell df` internally.
    """
    return ds.get_storage_info(serial=serial)


@router.get("/device/packages", response_model=PackagesInfo)
async def device_packages(serial: Optional[str] = Query(default=None)):
    """
    Return installed package counts (system + user) and package names.
    Uses `adb shell pm list packages` internally.
    Note: this can take 3-5 seconds on large devices.
    """
    return ds.get_packages_info(serial=serial)


@router.get("/device/summary", response_model=LiveDeviceSummary)
async def device_summary(serial: Optional[str] = Query(default=None)):
    """
    Lightweight combined summary: manufacturer, model, Android version,
    battery level and storage usage.  Designed for the Dashboard KPI bar.
    """
    return ds.get_live_summary(serial=serial)


@router.get("/device/adb-status")
async def adb_status():
    """
    Report whether the adb binary is installed and responsive.
    Safe to call even when no device is connected.
    """
    return ss.get_adb_version()
