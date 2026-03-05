import { createContext, useContext, useState, useEffect } from 'react';

export const themes = {
  amazon: {
    name: 'Amazon Classic',
    primary: '#FF9900',
    primaryDark: '#e47911',
    primaryLight: '#ffb84d',
    secondary: '#232f3e',
    secondaryDark: '#131a22',
    accent: '#febd69',
    navBg: '#232f3e',
    navText: '#ffffff',
    background: '#eaeded',
    surface: '#ffffff',
    text: '#111111',
    textMuted: '#555555',
    border: '#dddddd',
    success: '#067D62',
    error: '#c0392b',
    badge: '#CC0C39',
  },
  blue: {
    name: 'Ocean Blue',
    primary: '#1a73e8',
    primaryDark: '#1557b0',
    primaryLight: '#4a90e2',
    secondary: '#0d47a1',
    secondaryDark: '#002171',
    accent: '#64b5f6',
    navBg: '#0d47a1',
    navText: '#ffffff',
    background: '#f0f4ff',
    surface: '#ffffff',
    text: '#111111',
    textMuted: '#555555',
    border: '#dce3f0',
    success: '#1e7e34',
    error: '#c0392b',
    badge: '#e53935',
  },
  green: {
    name: 'Forest Green',
    primary: '#2e7d32',
    primaryDark: '#1b5e20',
    primaryLight: '#60ad5e',
    secondary: '#1b5e20',
    secondaryDark: '#003300',
    accent: '#81c784',
    navBg: '#1b5e20',
    navText: '#ffffff',
    background: '#f1f8f1',
    surface: '#ffffff',
    text: '#111111',
    textMuted: '#555555',
    border: '#c8e6c9',
    success: '#2e7d32',
    error: '#c0392b',
    badge: '#d32f2f',
  },
  purple: {
    name: 'Royal Purple',
    primary: '#7b1fa2',
    primaryDark: '#4a0072',
    primaryLight: '#ae52d4',
    secondary: '#4a0072',
    secondaryDark: '#21005d',
    accent: '#ce93d8',
    navBg: '#4a0072',
    navText: '#ffffff',
    background: '#f8f0ff',
    surface: '#ffffff',
    text: '#111111',
    textMuted: '#555555',
    border: '#e1bee7',
    success: '#2e7d32',
    error: '#c0392b',
    badge: '#d32f2f',
  },
  dark: {
    name: 'Dark Mode',
    primary: '#FF9900',
    primaryDark: '#e47911',
    primaryLight: '#ffb84d',
    secondary: '#1a1a2e',
    secondaryDark: '#0f0f1a',
    accent: '#febd69',
    navBg: '#0f0f1a',
    navText: '#ffffff',
    background: '#121212',
    surface: '#1e1e1e',
    text: '#e0e0e0',
    textMuted: '#aaaaaa',
    border: '#333333',
    success: '#4caf50',
    error: '#f44336',
    badge: '#FF9900',
  },
  rose: {
    name: 'Rose Gold',
    primary: '#c2185b',
    primaryDark: '#880e4f',
    primaryLight: '#f06292',
    secondary: '#880e4f',
    secondaryDark: '#560027',
    accent: '#f48fb1',
    navBg: '#880e4f',
    navText: '#ffffff',
    background: '#fff8f8',
    surface: '#ffffff',
    text: '#111111',
    textMuted: '#555555',
    border: '#f8bbd9',
    success: '#2e7d32',
    error: '#c0392b',
    badge: '#d32f2f',
  },
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [activeTheme, setActiveTheme] = useState(() => {
    return localStorage.getItem('shopTheme') || 'amazon';
  });

  const theme = themes[activeTheme];

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme).forEach(([key, value]) => {
      if (typeof value === 'string' && key !== 'name') {
        root.style.setProperty(`--color-${key}`, value);
      }
    });
    localStorage.setItem('shopTheme', activeTheme);
  }, [activeTheme, theme]);

  return (
    <ThemeContext.Provider value={{ theme, activeTheme, setActiveTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
