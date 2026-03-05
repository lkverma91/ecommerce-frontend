import { useState } from 'react';
import { useTheme, themes } from '../../context/ThemeContext';
import './ThemeSwitcher.css';

const ThemeSwitcher = () => {
  const { activeTheme, setActiveTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themeColors = {
    amazon: ['#FF9900', '#232f3e'],
    blue: ['#1a73e8', '#0d47a1'],
    green: ['#2e7d32', '#1b5e20'],
    purple: ['#7b1fa2', '#4a0072'],
    dark: ['#FF9900', '#121212'],
    rose: ['#c2185b', '#880e4f'],
  };

  return (
    <div className="theme-switcher">
      <button
        className="theme-toggle-btn"
        onClick={() => setIsOpen(prev => !prev)}
        title="Change Theme"
        aria-label="Change theme"
      >
        <span className="palette-icon">🎨</span>
        <span className="theme-toggle-label">Theme</span>
      </button>

      {isOpen && (
        <>
          <div className="theme-backdrop" onClick={() => setIsOpen(false)} />
          <div className="theme-panel">
            <div className="theme-panel-header">
              <span>Choose Theme</span>
              <button onClick={() => setIsOpen(false)} className="close-btn">✕</button>
            </div>
            <div className="theme-options">
              {Object.entries(themes).map(([key, t]) => (
                <button
                  key={key}
                  className={`theme-option ${activeTheme === key ? 'theme-option--active' : ''}`}
                  onClick={() => { setActiveTheme(key); setIsOpen(false); }}
                >
                  <div className="theme-swatch">
                    <div className="swatch-primary" style={{ background: themeColors[key][0] }} />
                    <div className="swatch-secondary" style={{ background: themeColors[key][1] }} />
                  </div>
                  <span className="theme-name">{t.name}</span>
                  {activeTheme === key && <span className="check-icon">✓</span>}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ThemeSwitcher;
