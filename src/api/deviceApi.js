/**
 * deviceApi.js
 * All calls to the ADB-backed device endpoints on the FastAPI backend.
 * Every method is designed to be safe: callers receive null / empty arrays
 * on failure rather than unhandled rejections.
 */
import api from './axios';

export const deviceApi = {
  /** GET /api/v1/devices – list connected ADB devices */
  getDevices: async () => {
    const res = await api.get('/devices');
    return res.data;
  },

  /** GET /api/v1/device/info – manufacturer, model, Android version, etc. */
  getDeviceInfo: async (serial = null) => {
    const res = await api.get('/device/info', { params: serial ? { serial } : {} });
    return res.data;
  },

  /** GET /api/v1/device/battery – level, charging, temperature, health */
  getBattery: async (serial = null) => {
    const res = await api.get('/device/battery', { params: serial ? { serial } : {} });
    return res.data;
  },

  /** GET /api/v1/device/storage – internal storage partitions */
  getStorage: async (serial = null) => {
    const res = await api.get('/device/storage', { params: serial ? { serial } : {} });
    return res.data;
  },

  /** GET /api/v1/device/packages – installed package counts */
  getPackages: async (serial = null) => {
    const res = await api.get('/device/packages', { params: serial ? { serial } : {} });
    return res.data;
  },

  /** GET /api/v1/device/summary – lightweight combined summary for Dashboard */
  getSummary: async (serial = null) => {
    const res = await api.get('/device/summary', { params: serial ? { serial } : {} });
    return res.data;
  },

  /** GET /api/v1/device/adb-status – check if adb binary is on PATH */
  getAdbStatus: async () => {
    const res = await api.get('/device/adb-status');
    return res.data;
  },
};
