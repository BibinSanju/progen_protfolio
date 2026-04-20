import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu } from 'lucide-react';

export default function Navbar() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <nav className="glass-nav">
      <div className="nav-container">
        <div className="logo">
          <span className="logo-text">PROGGEN <span className="highlight">Lab</span></span>
        </div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <button onClick={toggleTheme} className="icon-btn" aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
        <div className="mobile-menu-btn" style={{ display: 'none' }}>
          <Menu size={24} />
        </div>
      </div>
    </nav>
  );
}
