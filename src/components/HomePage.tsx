import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Tooltip from './Tooltip';

interface Project {
  id: number;
  name: string;
  description: string;
  details: string;
  price: string;
  category: string;
  gradient: string;
  accent: string;
  textColor: string;
  icon?: string;
  href?: string;
  buttonText?: string;
}

interface HomePageProps {
  onProjectChange?: (projectIndex: number) => void;
  navigate?: (path: string) => void
}

type HoveredButton = 'view' | 'preview' | null;

const projects: Project[] = [
  {
    id: 1,
    name: 'Wealth Management',
    description: 'Complete financial management platform for families and businesses with intuitive expense tracking.',
    details: 'Track expenses, manage family budgets, and make informed financial decisions with real-time analytics and AI-powered insights.',
    price: 'Coming Soon',
    category: 'Fintech Application',
    gradient: 'from-amber-100 via-orange-100 to-yellow-50',
    accent: 'from-yellow-600 to-amber-700',
    textColor: 'text-amber-900',
    icon: '💰',
    buttonText: 'iOS App Store →'
  },
  {
    id: 2,
    name: 'Tax Oracle',
    description: 'AI-powered tax optimization and compliance platform for businesses and individuals.',
    details: 'Automated tax calculations, deduction discovery, and compliance monitoring with intelligent recommendations for maximum savings.',
    price: 'In Development',
    category: 'Tax Technology',
    gradient: 'from-stone-100 via-neutral-50 to-amber-50',
    accent: 'from-stone-600 to-amber-600',
    textColor: 'text-stone-700',
    icon: '📊',
    buttonText: 'Preview →'
  },
  {
    id: 3,
    name: 'Astral',
    description: 'Explore the sky at the moment you were born.',
    details: 'Compare four house systems, explore five horoscope traditions, and discover compatibility and numerology in English or Spanish.',
    price: 'Free birth chart',
    category: 'Astrology',
    gradient: 'from-indigo-100 via-violet-50 to-sky-100',
    accent: 'from-indigo-700 to-violet-700',
    textColor: 'text-indigo-950',
    href: import.meta.env.VITE_ASTRAL_PREVIEW === '1' ? '/astral/' : 'https://astral.node144.com/'
  }
];

const HomePage: React.FC<HomePageProps> = ({ onProjectChange }) => {
  const [currentProject, setCurrentProject] = useState<number>(0);
  const [direction, setDirection] = useState<number>(0);
  const [hoveredButton, setHoveredButton] = useState<HoveredButton>(null);

  const nextProject = (): void => {
    setDirection(1);
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = (): void => {
    setDirection(-1);
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  // Comunicar cambio de proyecto al componente padre
  useEffect(() => {
    if (onProjectChange) {
      onProjectChange(currentProject);
    }
  }, [currentProject, onProjectChange]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent): void => {
      if (e.key === 'ArrowRight') nextProject();
      if (e.key === 'ArrowLeft') prevProject();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const current: Project = projects[currentProject];

  const slideVariants: Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95,
      rotateY: direction > 0 ? 15 : -15,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95,
      rotateY: direction < 0 ? 15 : -15,
    }),
  };

  const handleViewButtonHover = (): void => {
    setHoveredButton('view');
  };

  const handleViewButtonLeave = (): void => {
    setHoveredButton(null);
  };

  const handlePreviewButtonHover = (): void => {
    setHoveredButton('preview');
  };

  const handlePreviewButtonLeave = (): void => {
    setHoveredButton(null);
  };

  //const handleTaxOracleClick = (): void => {
    //window.open('#', '_blank');
  //};

  return (
    <div 
      className={`bg-gradient-to-br ${current.gradient} transition-all duration-1000 ease-in-out relative overflow-hidden`}
      style={{ 
        height: '100vh',
        paddingTop: 'clamp(80px, 12vh, 120px)', // Adaptativo según altura
        paddingBottom: '20px'
      }}
    >
      {/* Enhanced Background Elements - CONTENIDAS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-r from-white/10 to-white/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360, scale: [1.1, 1, 1.1] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-r from-white/10 to-white/5 rounded-full blur-3xl"
        />
        
        {/* Floating particles - CONTENIDAS EN EL VIEWPORT */}
        {[...Array(6)].map((_, i: number) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0], // Reducido de -30 a -20
              x: [0, Math.sin(i) * 15, 0], // Reducido de 20 a 15
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
            className="absolute w-2 h-2 bg-white/30 rounded-full"
            style={{
              top: `${25 + (i * 10)}%`, // Ajustado para mantener dentro del viewport
              left: `${15 + (i * 10)}%`, // Ajustado para mantener dentro del viewport
            }}
          />
        ))}
      </div>

      {/* Main Content - AHORA usa calc() para altura exacta */}
      <div 
        className="relative flex items-center justify-center"
        style={{  
          height: 'calc(100vh - clamp(100px, 14vh, 140px))',
          minHeight: '500px',
          maxHeight: '800px' }}
      >
        
        {/* Enhanced Project Counter */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-4 sm:top-8 right-4 sm:right-8 z-20 bg-white/10 backdrop-blur-md rounded-full px-3 sm:px-4 py-1 sm:py-2 border border-white/20"
        >
          <span className={'text-xs sm:text-sm font-medium ${current.textColor} opacity-80'}>
            {String(currentProject + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </motion.div>

        {/* Enhanced Navigation Buttons */}
          {projects.length > 1 && (
            <>
              <Tooltip content="Proyecto anterior (←)" show={false}>
                <motion.button
                  whileHover={{ scale: 1.1, x: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevProject}
                  className="fixed left-2 sm:left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-40 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition-all duration-300 shadow-lg"
                >
                  <ChevronLeft size={20} className='sm:w-5 sm:h-5 md:w-6 md:h-6 ${current.textColor}' />
                </motion.button>
              </Tooltip>

              <Tooltip content="Siguiente proyecto (→)" show={false}>
                <motion.button
                  whileHover={{ scale: 1.1, x: 5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextProject}
                  className="fixed right-2 sm:right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-40 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition-all duration-300 shadow-lg"
                >
                  <ChevronRight size={20} className='sm:w-5 sm:h-5 md:w-6 md:h-6 ${current.textColor}'/>
                </motion.button>
              </Tooltip>
            </>
          )}

        {/* Enhanced Project Content */}
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentProject}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 250, damping: 25 },
              opacity: { duration: 0.4 },
              scale: { duration: 0.4 },
              rotateY: { duration: 0.6 }
            }}
            className="flex flex-col lg:flex-row items-center justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            {/* Enhanced Project Info */}
            <div className="lg:w-1/2 space-y-4 sm:space-y-6 md:space-y-8 mb-6 sm:mb-8 lg:mb-0 lg:pr-16 w-full">
              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="space-y-2 sm:space-y-3 md:space-y-4"
              >
                <motion.span 
                  className={`inline-block text-xs sm:text-sm font-semibold ${current.textColor} opacity-70 uppercase tracking-wider bg-white/20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full backdrop-blur-sm`}
                  whileHover={{ scale: 1.05 }}
                >
                  {current.category}
                </motion.span>
                
                <motion.h1 
                  className={`text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold ${current.textColor} leading-tight`}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {current.name}
                </motion.h1>
                
                <motion.div 
                  className={`text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light ${current.textColor} mt-2 sm:mt-4 md:mt-6`}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {current.price}
                </motion.div>
              </motion.div>

              <motion.p 
                className={`text-sm xs:text-base sm:text-lg md:text-xl ${current.textColor} opacity-80 leading-relaxed max-w-lg`}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {current.description}
              </motion.p>

              <motion.p 
                className={`text-sm xs:text-base sm:text-lg md:text-xl ${current.textColor} opacity-80 leading-relaxed max-w-lg`}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                {current.details}
              </motion.p>

              {/* Enhanced Action Buttons */}
              <motion.div 
                className="flex flex-col xs:flex-row sm:flex-row gap-3 xs:gap-4 mt-6 xs:mt-8 sm:mt-10 w-full"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                {current.href ? (
                  <a
                    className={`inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r ${current.accent} px-8 py-4 font-semibold text-white shadow-xl`}
                    href={current.href}
                  >
                    Explore Astral <ArrowRight size={18} />
                  </a>
                ) : (
                  <>
                    <Tooltip
                      content="Coming Soon"
                      show={hoveredButton === 'view'}
                      delay={0.5}
                    >
                      <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onHoverStart={handleViewButtonHover}
                        onHoverEnd={handleViewButtonLeave}
                        disabled
                        className={`px-5 xs:px-6 sm:px-8 py-3 xs:py-3.5 sm:py-4 bg-gradient-to-r ${current.accent} text-white rounded-lg xs:rounded-xl font-semibold shadow-xl opacity-60 cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2 w-full xs:w-auto text-sm xs:text-base`}
                      >
                        <span>View Project</span>
                        <ArrowRight size={14} className="sm:w-4 sm:h-4 md:w-[18px] md:h-[18px]" />
                      </motion.button>
                    </Tooltip>

                    {/* Second Button */}
                    <Tooltip
                        content="Coming Soon"
                        show={hoveredButton === 'preview'}
                        delay={0.5}
                      >
                        <motion.button
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          onHoverStart={handlePreviewButtonHover}
                          onHoverEnd={handlePreviewButtonLeave}
                          disabled
                          className={`px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-lg sm:rounded-xl font-semibold opacity-60 cursor-not-allowed transition-all duration-300 ${current.textColor} shadow-lg w-full sm:w-auto text-sm sm:text-base`}
                        >
                          {current.buttonText}
                        </motion.button>
                      </Tooltip>
                  </>
                )}
              </motion.div>
            </div>

            {/* Enhanced Project Visual */}
            <div className="lg:w-1/2 flex justify-center w-full">
              <motion.div
                initial={{ scale: 0.8, rotate: -10, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                className="relative"
              >
                {/* Main Circle with Glassmorphism */}
                <div className="relative w-48 h-48 xs:w-60 xs:h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/30 via-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-2xl" />
                  
                  {/* Project Icon - NUEVOS ICONOS PERSONALIZADOS */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    {current.id === 3 ? (
                      <svg viewBox="0 0 300 300" className="w-full" aria-hidden="true">
                        <circle cx="150" cy="150" r="146" fill="#090d1d" />
                        {[46, 72, 98, 124].map((r, i) => (
                          <g key={r} transform={`rotate(${i * 137 + 20} 150 150)`}>
                            <circle cx="150" cy="150" r={r} fill="none" stroke="#958bb7" strokeOpacity=".6" />
                            <circle cx={150 + r} cy="150" r={i + 5} fill={['#ffd49e', '#97f5f6', '#e7d8f3', '#ffad89'][i]} />
                          </g>
                        ))}
                        <path d="M150 116 159 141 184 150 159 159 150 184 141 159 116 150 141 141Z" fill="#ffda91" />
                      </svg>
                    ) : current.name === 'Wealth Management' ? (
                      // MOCKUP DE MÓVIL CON APP DE GASTOS - MÁS MOVIMIENTO
                      <motion.div 
                        className="relative perspective-1000"
                        animate={{ 
                          rotateY: [-15, 15, -15],
                          rotateX: [-8, 8, -8],
                          y: [0, -15, 0],
                          scale: [1, 1.05, 1]
                        }}
                        transition={{ 
                          duration: 6, 
                          repeat: Infinity, 
                          ease: "easeInOut" 
                        }}
                        style={{
                          transformStyle: 'preserve-3d'
                        }}
                      >
                        {/* Móvil frame */}
                        <div className="w-20 h-32 xs:w-28 xs:h-48 sm:w-32 sm:h-56 bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl shadow-2xl border-2 sm:border-4 border-slate-700 transform-gpu"
                             style={{ transform: 'rotateX(10deg) rotateY(-5deg)' }}>
                          {/* Pantalla del móvil */}
                          <div className="absolute inset-2 bg-gradient-to-b from-white to-slate-50 rounded-2xl overflow-hidden">
                            
                            {/* Header de la app */}
                            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-2 flex items-center justify-between">
                              <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                              <div className="text-[8px] text-white font-bold">Mi Wallet</div>
                              <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                            </div>
                            
                            {/* Balance card */}
                            <div className="p-2 bg-gradient-to-r from-amber-100 to-orange-100 m-2 rounded-xl">
                              <div className="text-[6px] text-amber-800 font-medium">Balance Total</div>
                              <div className="text-[10px] text-amber-900 font-bold">€2,847.50</div>
                              <div className="flex justify-between mt-1">
                                <div className="text-[5px] text-green-600">+12% ↗</div>
                                <div className="text-[5px] text-amber-700">Este mes</div>
                              </div>
                            </div>
                            
                            {/* Transacciones */}
                            <div className="px-2 space-y-1">
                              <div className="text-[6px] text-slate-600 font-semibold mb-1">Gastos recientes</div>
                              
                              {/* Transacción 1 */}
                              <div className="flex items-center justify-between py-1">
                                <div className="flex items-center space-x-1">
                                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                                  <div>
                                    <div className="text-[5px] text-slate-800 font-medium">Supermercado</div>
                                    <div className="text-[4px] text-slate-500">Hoy 14:30</div>
                                  </div>
                                </div>
                                <div className="text-[5px] text-red-600 font-semibold">-€45.20</div>
                              </div>
                              
                              {/* Transacción 2 */}
                              <div className="flex items-center justify-between py-1">
                                <div className="flex items-center space-x-1">
                                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                  <div>
                                    <div className="text-[5px] text-slate-800 font-medium">Gasolina</div>
                                    <div className="text-[4px] text-slate-500">Ayer 09:15</div>
                                  </div>
                                </div>
                                <div className="text-[5px] text-red-600 font-semibold">-€62.80</div>
                              </div>
                              
                              {/* Transacción 3 */}
                              <div className="flex items-center justify-between py-1">
                                <div className="flex items-center space-x-1">
                                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                  <div>
                                    <div className="text-[5px] text-slate-800 font-medium">Salario</div>
                                    <div className="text-[4px] text-slate-500">3 días</div>
                                  </div>
                                </div>
                                <div className="text-[5px] text-green-600 font-semibold">+€1,200</div>
                              </div>
                            </div>
                            
                            {/* Gráfico mini */}
                            <div className="px-2 mt-2">
                              <div className="h-8 bg-gradient-to-t from-amber-200 to-orange-200 rounded-lg flex items-end justify-center space-x-0.5 p-1">
                                {[60, 80, 40, 90, 70, 85, 95].map((height, i) => (
                                  <motion.div
                                    key={i}
                                    className="bg-gradient-to-t from-amber-500 to-orange-400 rounded-sm"
                                    style={{ 
                                      width: '2px',
                                      height: `${height}%`
                                    }}
                                    animate={{
                                      scaleY: [1, 1.1, 1]
                                    }}
                                    transition={{
                                      duration: 2,
                                      repeat: Infinity,
                                      delay: i * 0.2
                                    }}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          {/* Botón home */}
                          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-slate-600 rounded-full"></div>
                          
                          {/* Brillo en el móvil */}
                          <div className="absolute top-2 left-2 w-4 h-8 bg-gradient-to-br from-white/30 to-transparent rounded-2xl pointer-events-none"></div>
                          
                          {/* Sombra lateral */}
                          <div className="absolute top-0 -right-1 w-2 h-full bg-gradient-to-l from-black/40 to-transparent rounded-r-3xl pointer-events-none"></div>
                        </div>
                        
                        {/* Partículas de dinero flotando */}
                        {['€', '+', '💳', '📊'].map((symbol, i) => (
                          <motion.div
                            key={symbol}
                            className="absolute text-amber-600/40 font-bold text-lg pointer-events-none"
                            animate={{
                              y: [0, -25, -50],
                              x: [0, Math.sin(i) * 15, 0],
                              opacity: [0, 0.8, 0],
                              rotate: [0, 180, 360]
                            }}
                            transition={{
                              duration: 5,
                              repeat: Infinity,
                              delay: i * 1.2,
                              ease: "easeOut"
                            }}
                            style={{
                              top: '85%',
                              left: `${15 + i * 20}%`
                            }}
                          >
                            {symbol}
                          </motion.div>
                        ))}
                      </motion.div>
                    ) : (
                      // CALCULADORA 3D ANIMADA PARA TAX ORACLE - PANTALLA LIMPIA
                      <motion.div 
                        className="relative perspective-1000"
                        animate={{ 
                          rotateY: [0, 10, -10, 0],
                          rotateX: [0, 5, -5, 0],
                          y: [0, -10, 0],
                        }}
                        transition={{ 
                          duration: 8, 
                          repeat: Infinity, 
                          ease: "easeInOut" 
                        }}
                        style={{
                          transformStyle: 'preserve-3d'
                        }}
                      >
                        {/* Cuerpo principal de la calculadora */}
                        <div className="relative w-16 h-20 xs:w-22 xs:h-28 sm:w-28 sm:h-36 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 rounded-xl sm:rounded-2xl shadow-2xl transform-gpu" 
                             style={{ transform: 'rotateX(15deg) rotateY(-10deg)' }}>
                          
                          {/* Pantalla LIMPIA */}
                          <div className="absolute top-1.5 left-1.5 right-1.5 h-6 sm:top-2 sm:left-2 sm:right-2 sm:h-8 md:top-3 md:left-3 md:right-3 md:h-10 lg:h-12 bg-gradient-to-b from-slate-900 to-black rounded-lg border-2 border-slate-600 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-700/20 to-transparent"></div>
                            <div className="relative p-2 h-full flex flex-col justify-end">
                              {/* Pantalla vacía con solo un cursor parpadeante */}
                              <motion.div 
                                className="text-right text-slate-400 font-mono text-[6px] sm:text-[8px] md:text-[10px] lg:text-xs leading-none"
                                animate={{
                                  opacity: [0, 1, 0]
                                }}
                                transition={{
                                  duration: 1.5,
                                  repeat: Infinity
                                }}
                              >
                                _
                              </motion.div>
                            </div>
                          </div>
                          
                          {/* Botones de la calculadora */}
                          <div className="absolute top-8 left-1.5 right-1.5 bottom-1.5 sm:top-10 sm:left-2 sm:right-2 sm:bottom-2 md:top-13 md:left-3 md:right-3 md:bottom-3 lg:top-20 lg:left-3 lg:right-3 lg:bottom-3 gap-0.5 sm:gap-1 grid grid-cols-4">
                            <motion.div className="bg-gradient-to-b from-orange-400 to-orange-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                            <motion.div className="bg-gradient-to-b from-orange-400 to-orange-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                            <motion.div className="bg-gradient-to-b from-orange-400 to-orange-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                            <motion.div className="bg-gradient-to-b from-blue-400 to-blue-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                            
                            {/* Segunda fila */}
                            <motion.div className="bg-gradient-to-b from-slate-400 to-slate-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                            <motion.div className="bg-gradient-to-b from-slate-400 to-slate-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                            <motion.div className="bg-gradient-to-b from-slate-400 to-slate-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                            <motion.div className="bg-gradient-to-b from-blue-400 to-blue-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                            
                            {/* Tercera fila */}
                            <motion.div className="bg-gradient-to-b from-slate-400 to-slate-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                            <motion.div className="bg-gradient-to-b from-slate-400 to-slate-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                            <motion.div className="bg-gradient-to-b from-slate-400 to-slate-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                            <motion.div className="bg-gradient-to-b from-blue-400 to-blue-600 rounded-md shadow-lg row-span-2" whileHover={{ scale: 1.05 }} />
                            
                            {/* Cuarta fila */}
                            <motion.div className="bg-gradient-to-b from-slate-400 to-slate-600 rounded-md shadow-lg col-span-2" whileHover={{ scale: 1.05 }} />
                            <motion.div className="bg-gradient-to-b from-slate-400 to-slate-600 rounded-md shadow-lg" whileHover={{ scale: 1.05 }} />
                          </div>
                          
                          {/* Highlight 3D en la parte superior */}
                          <div className="absolute top-1 left-2 right-2 h-3 bg-gradient-to-b from-white/20 to-transparent rounded-t-2xl pointer-events-none"></div>
                          
                          {/* Sombra lateral derecha */}
                          <div className="absolute top-0 -right-1 w-2 h-full bg-gradient-to-l from-black/30 to-transparent rounded-r-2xl pointer-events-none" 
                               style={{ transform: 'rotateY(90deg) translateZ(1px)' }}></div>
                        </div>
                        
                        {/* Partículas de números flotando */}
                        {['%', '€', '+', '='].map((symbol, i) => (
                          <motion.div
                            key={symbol}
                            className="absolute text-stone-600/40 font-bold text-sm sm:text-base md:text-lg pointer-events-none"
                            animate={{
                              y: [0, -15, -30],
                              x: [0, Math.sin(i) * 8, 0],
                              opacity: [0, 0.6, 0],
                              rotate: [0, 180, 360]
                            }}
                            transition={{
                              duration: 4,
                              repeat: Infinity,
                              delay: i * 1,
                              ease: "easeOut"
                            }}
                            style={{
                              top: '80%',
                              left: `${20 + i * 15}%`
                            }}
                          >
                            {symbol}
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </div>

                  {/* Enhanced Floating Elements - CONTENIDAS */}
                  <motion.div
                    animate={{ 
                      y: [-10, 10, -10], // Reducido de -15/15 a -10/10
                      rotate: [0, 180, 360]
                    }}
                    transition={{ 
                      duration: 6, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                    className={`absolute -top-4 -right-4 w-6 h-6 bg-gradient-to-r ${current.accent} opacity-40 rounded-full backdrop-blur-sm shadow-lg`}
                  />
                  
                  <motion.div
                    animate={{ 
                      y: [10, -10, 10], // Reducido 
                      x: [-3, 3, -3] // Reducido de -5/5 a -3/3
                    }}
                    transition={{ 
                      duration: 8, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                    className={`absolute -bottom-6 -left-6 w-5 h-5 bg-gradient-to-r ${current.accent} opacity-40 rounded-full backdrop-blur-sm shadow-lg`}
                  />
                  
                  <motion.div
                    animate={{ 
                      x: [-6, 6, -6], // Reducido de -8/8 a -6/6
                      scale: [1, 1.1, 1] // Reducido de 1.2 a 1.1
                    }}
                    transition={{ 
                      duration: 10, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                    className="absolute top-1/2 -left-12 w-4 h-4 bg-orange-400/40 rounded-full backdrop-blur-sm shadow-lg"
                  />
                  
                  <motion.div
                    animate={{ 
                      y: [-8, 8, -8], // Reducido de -10/10 a -8/8
                      rotate: [0, -180, -360]
                    }}
                    transition={{ 
                      duration: 7, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                    className="absolute top-1/4 -right-8 w-4 h-4 bg-cyan-400/40 rounded-full backdrop-blur-sm shadow-lg"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HomePage;