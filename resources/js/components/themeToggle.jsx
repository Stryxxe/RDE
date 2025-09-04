import React from 'react';
import { useAppearance } from '../Contexts/AppearanceContext';

const ThemeToggle = () => {
  const { appearance, setAppearance } = useAppearance();

  const toggleAppearance = () => {
    const newAppearance = appearance === 'dark' ? 'light' : 'dark';
    setAppearance(newAppearance);
    // You can also save to localStorage here
    localStorage.setItem('appearance', newAppearance);
  };

  return (
    <button
      onClick={toggleAppearance}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700"
    >
      {appearance === 'dark' ? '🌙' : '☀️'}
    </button>
  );
};

export default ThemeToggle;