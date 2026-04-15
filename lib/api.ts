import AsyncStorage from '@react-native-async-storage/async-storage';
import { Farmer, Farm, Allocation, CropReport } from './types';
import { mockFarmer, mockFarms, mockAllocations, mockReports } from './mock-data';

// Set to false when connecting to real Laravel API
const USE_MOCK = true;

// Update with your Laravel API base URL
const API_BASE_URL = 'http://your-laravel-api.test/api';

// ---------------------------------------------------------------------------
// Cache helpers
// ---------------------------------------------------------------------------
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

const saveCache = async (key: string, data: any): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify({ data, ts: Date.now() }));
  } catch (_) {}
};

const loadCache = async <T>(key: string): Promise<T | null> => {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return null;
    const { data, ts } = JSON.parse(raw);
    if (Date.now() - ts > CACHE_TTL_MS) return null; // expired
    return data as T;
  } catch (_) {
    return null;
  }
};

// ---------------------------------------------------------------------------
// Auth Token Management
// ---------------------------------------------------------------------------
export const getToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem('auth_token');
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};

export const setToken = async (token: string): Promise<void> => {
  try {
    await AsyncStorage.setItem('auth_token', token);
  } catch (error) {
    console.error('Error setting token:', error);
  }
};

export const removeToken = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem('auth_token');
  } catch (error) {
    console.error('Error removing token:', error);
  }
};

// ---------------------------------------------------------------------------
// Auth API
// ---------------------------------------------------------------------------

/**
 * Step 1 of login: request an OTP to be sent to the provided mobile number.
 */
export const sendOTP = async (
  mobileNumber: string
): Promise<{ success: boolean; message?: string }> => {
  if (USE_MOCK) {
    return { success: true, message: 'OTP sent (demo — use any 6-digit code)' };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/auth/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile_number: mobileNumber }),
    });
    const data = await response.json();
    return response.ok
      ? { success: true, message: data.message }
      : { success: false, message: data.message || 'Failed to send OTP' };
  } catch (error) {
    console.error('sendOTP error:', error);
    return { success: false, message: 'Network error. Please try again.' };
  }
};

/**
 * Step 2 of login: verify OTP and return farmer profile + token.
 */
export const loginWithOTP = async (
  mobileNumber: string,
  otp: string
): Promise<{ success: boolean; token?: string; farmer?: Farmer }> => {
  if (USE_MOCK) {
    return {
      success: true,
      token: 'mock-token-' + Date.now(),
      farmer: mockFarmer,
    };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile_number: mobileNumber, otp }),
    });
    const data = await response.json();
    if (response.ok) {
      await setToken(data.token);
      return { success: true, token: data.token, farmer: data.farmer };
    }
    return { success: false };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false };
  }
};

// ---------------------------------------------------------------------------
// Data API (with offline caching)
// ---------------------------------------------------------------------------

export const getFarmerProfile = async (lfid: string): Promise<Farmer | null> => {
  if (USE_MOCK) return mockFarmer;

  const cacheKey = `cache_farmer_${lfid}`;
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/farmer/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.ok) {
      const data = await response.json();
      await saveCache(cacheKey, data.farmer);
      return data.farmer;
    }
    return await loadCache<Farmer>(cacheKey);
  } catch (error) {
    console.error('Error fetching profile:', error);
    return await loadCache<Farmer>(cacheKey);
  }
};

export const getFarmerFarms = async (lfid: string): Promise<Farm[]> => {
  if (USE_MOCK) return mockFarms;

  const cacheKey = `cache_farms_${lfid}`;
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/farmer/farms`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.ok) {
      const data = await response.json();
      await saveCache(cacheKey, data.farms);
      return data.farms;
    }
    return (await loadCache<Farm[]>(cacheKey)) ?? [];
  } catch (error) {
    console.error('Error fetching farms:', error);
    return (await loadCache<Farm[]>(cacheKey)) ?? [];
  }
};

export const getFarmerAllocations = async (lfid: string): Promise<Allocation[]> => {
  if (USE_MOCK) return mockAllocations;

  const cacheKey = `cache_allocations_${lfid}`;
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/farmer/allocations`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.ok) {
      const data = await response.json();
      await saveCache(cacheKey, data.allocations);
      return data.allocations;
    }
    return (await loadCache<Allocation[]>(cacheKey)) ?? [];
  } catch (error) {
    console.error('Error fetching allocations:', error);
    return (await loadCache<Allocation[]>(cacheKey)) ?? [];
  }
};

export const getFarmerReports = async (lfid: string): Promise<CropReport[]> => {
  if (USE_MOCK) return mockReports;

  const cacheKey = `cache_reports_${lfid}`;
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/farmer/reports`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.ok) {
      const data = await response.json();
      await saveCache(cacheKey, data.reports);
      return data.reports;
    }
    return (await loadCache<CropReport[]>(cacheKey)) ?? [];
  } catch (error) {
    console.error('Error fetching reports:', error);
    return (await loadCache<CropReport[]>(cacheKey)) ?? [];
  }
};

export const submitCropReport = async (reportData: any): Promise<boolean> => {
  if (USE_MOCK) {
    // Simulate a short network delay
    await new Promise((res) => setTimeout(res, 800));
    return true;
  }

  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/farmer/reports`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(reportData),
    });
    return response.ok;
  } catch (error) {
    console.error('Error submitting report:', error);
    return false;
  }
};
