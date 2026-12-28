// Header.tsx - SOLUCIÓN DEFINITIVA
import React from 'react';
import { motion } from 'framer-motion';
import type { RouterChildProps } from './Router';

interface Project {
  id: number;
  textColor: string;
  bgNavbar: string;
  logoRing: string;
}

interface HeaderProps extends RouterChildProps {
  currentProject?: number;
}

const projects: Project[] = [
  {
    id: 1,
    textColor: 'text-amber-800',
    bgNavbar: 'from-amber-50/90 to-orange-50/90',
    logoRing: 'ring-amber-200/50'
  },
  {
    id: 2,
    textColor: 'text-stone-700',
    bgNavbar: 'from-stone-50/90 to-neutral-50/90',
    logoRing: 'ring-stone-200/50'
  },
  {
    id: 3,
    textColor: 'text-indigo-950',
    bgNavbar: 'from-indigo-50/90 to-violet-50/90',
    logoRing: 'ring-indigo-200/50'
  }
];

const Header: React.FC<HeaderProps> = ({ currentPath, navigate, currentProject = 0 }) => {
  const isAboutPage: boolean = currentPath === '/about-us';
  const current: Project = projects[currentProject] || projects[0];
  
  const handleLogoClick = (): void => {
    navigate('/');
  };

  const handleAboutClick = (): void => {
    navigate('/about-us');
  };
  
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`
        fixed top-0 left-0 right-0 z-50 
        backdrop-blur-md
        ${isAboutPage 
          ? 'bg-white/80 border-b border-slate-200/50 shadow-sm' 
          : `bg-gradient-to-r ${current.bgNavbar} border-b border-white/30 shadow-sm`
        }
      `}
      style={{ height: '80px', minHeight: '80px' }}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center">
        {/* Logo */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          onClick={handleLogoClick}
          className="flex items-center space-x-3 cursor-pointer"
        >
          <div 
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ring-2 ${
              isAboutPage ? 'ring-blue-200/50' : current.logoRing
            }`}
            style={{background: 'linear-gradient(135deg, #03045E 0%, #0077B6 100%)'}}
          >
            <span className="text-white font-bold text-lg">N</span>
          </div>
          <span className={`font-bold text-xl ${
            isAboutPage 
              ? 'text-slate-800' 
              : 'bg-gradient-to-r from-blue-900 to-blue-600 bg-clip-text text-transparent'
          }`}>
            NODE144
          </span>
        </motion.div>
        
        {/* Navigation - Solo About Us */}
        <nav className="flex items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={handleAboutClick}
            className={`font-medium transition-all duration-300 px-6 py-2 rounded-full ${
              currentPath === '/about-us' 
                ? 'bg-blue-600 text-white shadow-lg' 
                : isAboutPage 
                  ? 'text-slate-600 hover:text-slate-800 hover:bg-slate-100' 
                  : `${current.textColor} hover:bg-white/40 hover:shadow-md`
            }`}
          >
            About Us
          </motion.button>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;