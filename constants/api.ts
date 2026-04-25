import Constants from 'expo-constants';
import { Platform } from 'react-native';

function stripTrailingSlash(value: string) {
  return value.replace(/\/+$/, '');
}

function getExpoHost() {
  const linkingUri = Constants.linkingUri;

  if (linkingUri) {
    try {
      const normalizedUri = linkingUri.startsWith('exp://')
        ? linkingUri.replace('exp://', 'http://')
        : linkingUri;

      return new URL(normalizedUri).hostname;
    } catch {
      // Fall through to Expo config parsing.
    }
  }

  const expoConfig = Constants.expoConfig as { hostUri?: string } | null;
  return expoConfig?.hostUri?.split(':')[0] ?? null;
}

function resolveApiBaseUrl() {
  const configuredBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();

  if (configuredBaseUrl) {
    return stripTrailingSlash(configuredBaseUrl);
  }

  const expoHost = getExpoHost();

  if (expoHost) {
    return `http://${expoHost}:4000`;
  }

  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:4000';
  }

  return 'http://localhost:4000';
}

export const API_BASE_URL = resolveApiBaseUrl();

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
