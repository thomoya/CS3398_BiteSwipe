import React from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import './ThemeToggle.css';

export default function ThemeToggle({ toggle, isDark }) {
  return (
    <button 
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`theme-toggle-button ${isDark ? 'dark' : 'light'}`}
    >
      {isDark ? <FaMoon /> : <FaSun />}
    </button>
  );
}
