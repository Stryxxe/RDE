import React, { createContext, useContext, useEffect, useState } from 'react';

const AppearanceContext = createContext();

export const useAppearance = () => {
  const context = useContext(AppearanceContext);
  if (!context) {
    throw new Error('useAppearance must be used within an AppearanceProvider');
  }
  return context;
};

export const AppearanceProvider = ({ children, initialAppearance = 'system' }) => {
  const [appearance, setAppearance] = useState(initialAppearance);

  useEffect(() => {
    const updateAppearance = () => {
      if (appearance === 'system') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } else if (appearance === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    updateAppearance();

    // Listen for system preference changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', updateAppearance);

    return () => {
      mediaQuery.removeEventListener('change', updateAppearance);
    };
  }, [appearance]);

  const value = {
    appearance,
    setAppearance,
  };

  return (
    <AppearanceContext.Provider value={value}>
      {children}
    </AppearanceContext.Provider>
  );
};