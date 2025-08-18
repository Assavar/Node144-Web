import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface AboutUsPageProps {
  //currentPath: string;
  navigate: (path: string) => void;
}

const AboutUsPage: React.FC<AboutUsPageProps> = ({ navigate }) => {
  const handleExploreClick = (): void => {
    if (navigate) {
      navigate('/');
    }
  };

  return (
    <div 
      className="bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden"
      style={{ 
        height: '100vh',
        paddingTop: '100px',
        paddingBottom: '20px'
      }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.05, 1] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-slate-200/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360, scale: [1.05, 1, 1.05] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-r from-slate-200/20 to-blue-200/20 rounded-full blur-3xl"
        />
      </div>

      {/* Main Content - Centrado sin scroll */}
      <div 
        className="relative flex items-center justify-center px-4 sm:px-6"
        style={{ height: 'calc(100vh - 120px)',
                minHeight: '400px'  }}
      >
        <div className="max-w-4xl mx-auto text-center space-y-12">
          
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* About Us Badge */}
            <motion.span 
              className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-wider bg-blue-100 px-6 py-3 rounded-full"
              whileHover={{ scale: 1.05 }}
            >
              About Us
            </motion.span>
            
            {/* Main Title */}
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
              Our Technological{' '}
              <span className="text-blue-600">Journey</span>
            </h1>
            
            {/* Description */}
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Founded with the vision of democratizing access to advanced financial tools, NODE144 combines artificial intelligence and user-centered design to transform financial management.
            </p>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16"
          >
            {/* Stat 1 */}
            <div className="text-center space-y-2">
              <div className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">5+ years</div>
              <div className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                OF TECHNOLOGICAL DEMOCRATIZATION
              </div>
              <div className="text-slate-600">
                developing financial support solutions
              </div>
            </div>

            {/* Stat 2 */}
            <div className="text-center space-y-2">
              <div className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">99% satisfaction</div>
              <div className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                OF OUR USERS
              </div>
              <div className="text-slate-600">
                reflects our customer-centric approach
              </div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-xl xs:text-2xl sm:text-3xl font-bold text-slate-900">
              Ready to transform your finances?
            </h2>
            
            <p className="text-slate-600 max-w-2xl mx-auto">
              Join the families that already trust NODE144 to guide their financial management with cutting-edge technology.
            </p>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExploreClick}
              className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <span>Dive in</span>
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;