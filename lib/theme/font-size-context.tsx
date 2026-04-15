import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type FontSize = 'small' | 'medium' | 'large' | 'xlarge';

export interface FontSizeConfig {
  label: string;
  scale: number;
  sizes: {
    xs: number;
    sm: number;
    base: number;
    lg: number;
    xl: number;
    '2xl': number;
    '3xl': number;
  };
}

const FONT_SIZE_CONFIG: Record<FontSize, FontSizeConfig> = {
  small: {
    label: 'Small',
    scale: 0.85,
    sizes: {
      xs: 10,
      sm: 12,
      base: 13,
      lg: 15,
      xl: 17,
      '2xl': 20,
      '3xl': 24,
    },
  },
  medium: {
    label: 'Medium',
    scale: 1.0,
    sizes: {
      xs: 12,
      sm: 14,
      base: 16,
      lg: 18,
      xl: 20,
      '2xl': 24,
      '3xl': 30,
    },
  },
  large: {
    label: 'Large',
    scale: 1.15,
    sizes: {
      xs: 14,
      sm: 16,
      base: 18,
      lg: 20,
      xl: 24,
      '2xl': 28,
      '3xl': 34,
    },
  },
  xlarge: {
    label: 'Extra Large',
    scale: 1.3,
    sizes: {
      xs: 16,
      sm: 18,
      base: 20,
      lg: 24,
      xl: 28,
      '2xl': 32,
      '3xl': 38,
    },
  },
};

const FONT_SIZE_STORAGE_KEY = '@app_font_size';

interface FontSizeContextType {
  fontSize: FontSize;
  config: FontSizeConfig;
  setFontSize: (size: FontSize) => Promise<void>;
}

const FontSizeContext = createContext<FontSizeContextType | undefined>(undefined);

export const FontSizeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [fontSize, setFontSizeState] = useState<FontSize>('medium');
  const [config, setConfig] = useState<FontSizeConfig>(FONT_SIZE_CONFIG.medium);

  // Load saved font size on mount
  useEffect(() => {
    loadSavedFontSize();
  }, []);

  const loadSavedFontSize = async () => {
    try {
      const savedSize = await AsyncStorage.getItem(FONT_SIZE_STORAGE_KEY);
      if (savedSize && FONT_SIZE_CONFIG[savedSize as FontSize]) {
        setFontSizeState(savedSize as FontSize);
        setConfig(FONT_SIZE_CONFIG[savedSize as FontSize]);
      }
    } catch (error) {
      console.error('Error loading font size:', error);
    }
  };

  const setFontSize = async (size: FontSize) => {
    try {
      await AsyncStorage.setItem(FONT_SIZE_STORAGE_KEY, size);
      setFontSizeState(size);
      setConfig(FONT_SIZE_CONFIG[size]);
    } catch (error) {
      console.error('Error saving font size:', error);
    }
  };

  return (
    <FontSizeContext.Provider value={{ fontSize, config, setFontSize }}>
      {children}
    </FontSizeContext.Provider>
  );
};

export const useFontSize = (): FontSizeContextType => {
  const context = useContext(FontSizeContext);
  if (!context) {
    throw new Error('useFontSize must be used within FontSizeProvider');
  }
  return context;
};

export { FONT_SIZE_CONFIG };
