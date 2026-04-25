export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

// Health
export const HEALTH_ENDPOINT = `${API_BASE_URL}/api/health`;

// Emergency (SOS & Cases)
export const SOS_ENDPOINT = `${API_BASE_URL}/api/emergency/sos`;
export const CASES_ENDPOINT = `${API_BASE_URL}/api/emergency/cases`;
export const CASE_BY_ID_ENDPOINT = (caseId: string) => `${API_BASE_URL}/api/emergency/cases/${caseId}`;

// Ambulance (Drivers)
export const AMBULANCE_DRIVERS_ENDPOINT = `${API_BASE_URL}/api/ambulance/drivers`;
export const AMBULANCE_DRIVER_BY_ID_ENDPOINT = (driverId: string) => `${API_BASE_URL}/api/ambulance/drivers/${driverId}`;

// Dashboard
export const DASHBOARD_SUMMARY_ENDPOINT = `${API_BASE_URL}/api/dashboard/summary`;
