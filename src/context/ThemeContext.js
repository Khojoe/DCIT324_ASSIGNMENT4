import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

const lightColors = {
  background: '#F5F6F8',
  card: '#ffffff',
  text: '#3A3A3C',
  subtext: '#8A8A8F',
  border: '#E5E5EA',
  inputBg: '#EBEBF0',
  drawerHeaderBg: '#F5F6F8',
  primary: '#E3350D',
};

const darkColors = {
  background: '#121212',
  card: '#1C1C1E',
  text: '#ffffff',
  subtext: '#8A8A8F',
  border: '#38383A',
  inputBg: '#2C2C2E',
  drawerHeaderBg: '#1C1C1E',
  primary: '#FB6C6C',
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const isDark = theme === 'dark';
  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
