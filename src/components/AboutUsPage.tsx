import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Shield, Users, Award } from 'lucide-react';

interface Stat {
  number: string;
  label: string;
  description: string;
}

interface AboutUsPageProps {
  navigate?: (path: string) => void;
}

const AboutUsPage: React.FC<AboutUsPageProps> = ({ navigate }) => {
  const stats: Stat[] = [
    {
      number: "5+ años",
      label: "de innovación fintech",
      description: "desarrollando soluciones financieras de vanguardia"
    },
    {
      number: "50+ Clientes",
      label: "confían en nosotros",
      description: "empresas que han transformado sus finanzas"
    },
    {
      number: "10+ Premios",
      label: "en innovación tecnológica",
      description: "reconocimientos por excelencia en desarrollo"
    },
    {
      number: "99% Satisfacción",
      label: "de nuestros usuarios",
      description: "refleja nuestro enfoque centrado en el cliente"
    }
  ];

  const handleExploreClick = (): void => {
    if (navigate) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden">
      {/* IMPORTANTE: pt-24 para compensar el header fixed */}
      <div className="pt-24">
        {/* Main Content Container */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          
          {/* Header Section */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            
            {/* Left Content */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.span 
                  className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-wider bg-blue-100 px-4 py-2 rounded-full"
                  whileHover={{ scale: 1.05 }}
                >
                  About us
                </motion.span>
                
                <motion.h1 
                  className="text-5xl lg:text-6xl font-bold text-slate-800 leading-tight"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  Nuestro Viaje
                  <br />
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                    Fintech
                  </span>
                </motion.h1>
              </div>

              <motion.p 
                className="text-xl text-slate-600 leading-relaxed max-w-lg"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Fundada con la visión de democratizar el acceso a herramientas financieras avanzadas, NODE144 combina inteligencia artificial y diseño centrado en el usuario para transformar la gestión financiera.
              </motion.p>

              {/* Stats Grid */}
              <motion.div 
                className="grid grid-cols-2 gap-6 pt-8"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="space-y-2"
                  >
                    <div className="text-2xl lg:text-3xl font-bold text-slate-800">
                      {stat.number}
                    </div>
                    <div className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
                      {stat.label}
                    </div>
                    <div className="text-sm text-slate-500 leading-relaxed">
                      {stat.description}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-100 to-cyan-100">
                {/* AI Generated Image Placeholder - Tech Team */}
                <div className="aspect-[4/3] bg-gradient-to-br from-blue-200 via-slate-100 to-cyan-200 flex items-center justify-center relative overflow-hidden">
                  
                  {/* Simulated Tech Office Scene */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* Background elements */}
                    <div className="absolute top-8 left-8 w-16 h-12 bg-blue-300/30 rounded-lg"></div>
                    <div className="absolute top-8 right-8 w-20 h-16 bg-slate-300/40 rounded-xl"></div>
                    <div className="absolute bottom-8 left-12 w-24 h-4 bg-cyan-300/30 rounded-full"></div>
                    
                    {/* Center focus - Team collaboration */}
                    <div className="relative z-10 text-center space-y-4">
                      <div className="w-24 h-24 mx-auto bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
                        <Users size={40} className="text-white" />
                      </div>
                      <div className="space-y-2">
                        <div className="text-lg font-semibold text-slate-700">Equipo NODE144</div>
                        <div className="text-sm text-slate-500">Innovando el futuro financiero</div>
                      </div>
                    </div>

                    {/* Floating tech elements */}
                    <motion.div
                      animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-20 right-20 w-8 h-8 bg-blue-400/40 rounded-lg"
                    />
                    <motion.div
                      animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute bottom-24 left-20 w-6 h-6 bg-cyan-400/40 rounded-full"
                    />
                    <motion.div
                      animate={{ x: [-5, 5, -5] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-1/2 left-8 w-4 h-12 bg-slate-300/30 rounded-full"
                    />
                  </div>

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 to-transparent"></div>
                </div>

                {/* Image decorative border */}
                <div className="absolute inset-0 rounded-3xl ring-1 ring-slate-200/50"></div>
              </div>

              {/* Floating elements around image */}
              <motion.div
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg"
              >
                <TrendingUp size={20} className="text-white" />
              </motion.div>

              <motion.div
                animate={{ y: [15, -15, 15] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 w-12 h-12 bg-gradient-to-r from-slate-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg"
              >
                <Shield size={20} className="text-white" />
              </motion.div>

              <motion.div
                animate={{ x: [-10, 10, -10] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 -left-8 w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg"
              >
                <Award size={16} className="text-white" />
              </motion.div>
            </motion.div>
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="text-center bg-white rounded-3xl p-12 shadow-xl border border-slate-200/50"
          >
            <h3 className="text-3xl font-bold text-slate-800 mb-4">
              ¿Listo para transformar tus finanzas?
            </h3>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Únete a las empresas que ya confían en NODE144 para optimizar su gestión financiera con tecnología de vanguardia.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExploreClick}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center space-x-2"
            >
              <span>Explorar Proyectos</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.div>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;