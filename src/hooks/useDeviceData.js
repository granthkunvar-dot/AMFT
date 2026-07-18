/**
 * useDeviceData.js
 * ─────────────────
 * Shared React hook that fetches live ADB device data from the FastAPI backend.
 *
 * Features:
 *  - Combines devices list, device info, battery, and storage in one hook.
 *  - Auto-refreshes every `refreshInterval` ms (default 15 s).
 *  - Returns `connected: false` cleanly when no device is present.
 *  - Never throws to callers – all errors are surfaced via the `error` field.
 *
 * Usage:
 *   const { devices, deviceInfo, battery, storage, loading, error, refresh } = useDeviceData();
 */
import { useState, useEffect, useCallback } from 'react';
import { deviceApi } from '../api/deviceApi';

const DEFAULT_REFRESH_MS = 15_000;

export function useDeviceData({ refreshInterval = DEFAULT_REFRESH_MS } = {}) {
  const [devices, setDevices]       = useState({ devices: [], total: 0, adb_available: false });
  const [deviceInfo, setDeviceInfo] = useState({ connected: false });
  const [battery, setBattery]       = useState({ connected: false });
  const [storage, setStorage]       = useState({ connected: false, partitions: [] });
  const [adbStatus, setAdbStatus]   = useState({ available: false });
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);

  const fetchAll = useCallback(async () => {
    try {
      setError(null);

      // ADB status check is fast and cheap – always run it
      const [statusRes, devicesRes] = await Promise.allSettled([
        deviceApi.getAdbStatus(),
        deviceApi.getDevices(),
      ]);

      if (statusRes.status === 'fulfilled')  setAdbStatus(statusRes.value);
      if (devicesRes.status === 'fulfilled') setDevices(devicesRes.value);

      if (statusRes.status === 'rejected' && devicesRes.status === 'rejected') {
        setError('FastAPI backend service is offline');
      }

      // Only query device details when a device is online
      const onlineDevices = (devicesRes.status === 'fulfilled' && devicesRes.value?.devices)
        ? devicesRes.value.devices.filter(d => d.status === 'device')
        : [];

      if (onlineDevices.length > 0) {
        const serial = onlineDevices[0].serial;
        const [infoRes, battRes, storRes] = await Promise.allSettled([
          deviceApi.getDeviceInfo(serial),
          deviceApi.getBattery(serial),
          deviceApi.getStorage(serial),
        ]);

        if (infoRes.status === 'fulfilled') setDeviceInfo(infoRes.value);
        if (battRes.status === 'fulfilled') setBattery(battRes.value);
        if (storRes.status === 'fulfilled') setStorage(storRes.value);
      } else {
        setDeviceInfo({ connected: false });
        setBattery({ connected: false });
        setStorage({ connected: false, partitions: [] });
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch device data');
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch + polling
  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, refreshInterval);
    return () => clearInterval(interval);
  }, [fetchAll, refreshInterval]);

  return {
    devices,
    deviceInfo,
    battery,
    storage,
    adbStatus,
    loading,
    error,
    refresh: fetchAll,
  };
}
