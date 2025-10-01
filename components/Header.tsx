import React from 'react';
import { VoyanaLogoColor } from './icons/VoyanaLogoColor';

interface HeaderProps {
  onBack?: () => void;
  onOpenQuote: () => void;
}

const Header: React.FC<HeaderProps> = ({ onBack, onOpenQuote }) => {
  
  const LogoWrapper: React.FC<{children: React.ReactNode}> = ({ children }) => {
    if (onBack) {
      return (
        <button onClick={onBack} aria-label="Volver a la página principal" className="transition-transform duration-300 hover:scale-105">
          {children}
        </button>
      );
    }
    return <>{children}</>;
  };

  return (
    <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <LogoWrapper>
          <VoyanaLogoColor className="h-8" />
        </LogoWrapper>
        <button 
          onClick={onOpenQuote}
          className="bg-[#1856C5] text-white font-semibold px-6 py-2 rounded-lg hover:bg-[#1447a1] transition-colors duration-300"
        >
          Cotiza ahora
        </button>
      </div>
    </header>
  );
};

export default Header;