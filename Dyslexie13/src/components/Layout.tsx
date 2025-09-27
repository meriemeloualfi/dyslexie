import React, { ReactNode } from 'react';
import Navbar from './Navbar';
import { useAppContext } from '../context/AppContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { settings } = useAppContext();
  
  let bgColor = 'bg-dyslexia-light-bg';
  let textColor = 'text-gray-800';
  
  switch (settings.colorTheme) {
    case 'dark': // dark theme
      bgColor = 'bg-dyslexia-dark-bg';
      textColor = 'text-dyslexia-dark-text';
      break;
    default:
      // light theme
      bgColor = 'bg-dyslexia-light-bg';
      textColor = 'text-dyslexia-light-text';
      break;
  }
  
  
  const fontStyle = {
    fontFamily: settings.fontType === 'OpenDyslexic' 
      ? 'OpenDyslexic, sans-serif' 
      : settings.fontType,
    fontSize: `${settings.fontSize}px`,
    letterSpacing: `${settings.letterSpacing * 0.05}em`,
    lineHeight: settings.lineHeight,
  };

  return (
    <div 
      className={`min-h-screen ${bgColor} ${textColor} transition-colors duration-300`} 
      style={fontStyle}
    >
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
      <footer className="text-center py-4 text-sm opacity-80 mt-auto">
        © 2025 Dyslexie13 - Outil éducatif pour les élèves dyslexiques
      </footer>
    </div>
  );
};

export default Layout;