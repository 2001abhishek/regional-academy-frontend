import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';

export const colors = {
  light: {
    background: '#ffffff',
    foreground: '#252641',
    card: '#ffffff',
    cardForeground: '#252641',
    primary: '#5b72ee',
    primaryForeground: '#ffffff',
    secondary: '#29b9e7',
    secondaryForeground: '#ffffff',
    muted: '#f1f1f9',
    mutedForeground: '#848d9b',
    accent: '#5b72ee',
    accentForeground: '#ffffff',
    destructive: '#ef4444',
    destructiveForeground: '#ffffff',
    success: '#10b981',
    successForeground: '#ffffff',
    border: '#ededed',
    input: '#ededed',
    ring: '#5b72ee',
  },
  dark: {
    background: '#0a0a0a',
    foreground: '#fafafa',
    card: '#0a0a0a',
    cardForeground: '#fafafa',
    primary: '#fafafa',
    primaryForeground: '#171717',
    secondary: '#262626',
    secondaryForeground: '#fafafa',
    muted: '#262626',
    mutedForeground: '#a3a3a3',
    accent: '#262626',
    accentForeground: '#fafafa',
    destructive: '#7f1d1d',
    destructiveForeground: '#fafafa',
    success: '#22c55e',
    successForeground: '#fafafa',
    border: '#262626',
    input: '#262626',
    ring: '#525252',
  },
};

interface Theme {
  isDark: boolean;
  colors: typeof colors.light | typeof colors.dark;
}

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemColorScheme === 'dark');

  useEffect(() => {
    setIsDark(systemColorScheme === 'dark');
  }, [systemColorScheme]);

  const theme: Theme = {
    isDark,
    colors: isDark ? colors.dark : colors.light,
  };

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
