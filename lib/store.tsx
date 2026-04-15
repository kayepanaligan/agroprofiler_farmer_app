import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Farmer, AuthState } from './types';
import { getToken, setToken, removeToken, loginWithOTP, getFarmerProfile } from './api';
import { router } from 'expo-router';

interface AuthContextType extends AuthState {
  login: (mobileNumber: string, otp: string) => Promise<boolean>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [farmer, setFarmer] = useState<Farmer | null>(null);
  const [token, setTokenState] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing token on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const existingToken = await getToken();
      if (existingToken) {
        setTokenState(existingToken);
        setIsAuthenticated(true);
        // Fetch farmer profile
        const farmerData = await getFarmerProfile(''); // Will use token from storage
        if (farmerData) {
          setFarmer(farmerData);
        }
      }
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (mobileNumber: string, otp: string): Promise<boolean> => {
    try {
      const result = await loginWithOTP(mobileNumber, otp);
      
      if (result.success && result.token && result.farmer) {
        await setToken(result.token);
        setTokenState(result.token);
        setFarmer(result.farmer);
        setIsAuthenticated(true);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await removeToken();
      setTokenState(null);
      setFarmer(null);
      setIsAuthenticated(false);
      // Navigate to login page
      router.replace('/(auth)/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const refreshProfile = async () => {
    if (farmer) {
      const profileData = await getFarmerProfile(farmer.lfid);
      if (profileData) {
        setFarmer(profileData);
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        farmer,
        token,
        login,
        logout,
        refreshProfile,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
