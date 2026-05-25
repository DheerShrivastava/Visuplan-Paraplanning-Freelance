import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Globe } from 'lucide-react';

const IntroScreen = () => {
  const [showRegionSelector, setShowRegionSelector] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Always show the intro/selector on direct URL visits
    const timer = setTimeout(() => {
      setShowRegionSelector(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleRegionSelect = (region) => {
    localStorage.setItem('visuplan-region', region);
    try {
      sessionStorage.setItem('cameFromIntro', 'true');
    } catch {}
    navigate(`/${region}`);
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-primary-900 flex items-center justify-center relative overflow-hidden"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #0ea5e9 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary-400 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-primary-300 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-500 rounded-full blur-2xl"></div>
      </div>

      <AnimatePresence>
        {!showRegionSelector ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center z-10"
            style={{
              textAlign: 'center',
              zIndex: 10,
              color: 'white',
              position: 'relative'
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="mb-8"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center shadow-2xl">
                <img 
                  src="/assets/favicon.png" 
                  alt="Visuplan Logo" 
                  className="w-20 h-20 object-contain"
                />
              </div>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.1em" }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="text-5xl md:text-7xl font-poppins font-bold text-white mb-4"
              style={{
                fontSize: '4rem',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '1rem',
                letterSpacing: '0.1em'
              }}
            >
              Visuplan
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="mt-8"
            >
              <div className="flex justify-center space-x-1 mb-4">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                  className="w-2 h-2 bg-primary-400 rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                  className="w-2 h-2 bg-primary-400 rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                  className="w-2 h-2 bg-primary-400 rounded-full"
                />
              </div>
              
              {/* Skip Intro Button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2 }}
                onClick={() => setShowRegionSelector(true)}
                className="text-primary-300 hover:text-white text-sm underline transition-colors duration-300"
                style={{
                  color: '#bae6fd',
                  fontSize: '0.875rem',
                  textDecoration: 'underline',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Skip Intro
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="region-selector"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20 z-10 max-w-md w-full mx-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-8"
            >
              <MapPin className="w-12 h-12 text-primary-400 mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-poppins font-semibold text-white mb-2">
                Choose Your Financial Services Region
              </h2>
              <p className="text-primary-200 text-sm">
                Select your region to see relevant financial planning services
              </p>
            </motion.div>

            <div className="space-y-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRegionSelect('india')}
                className="w-full bg-gradient-to-r from-navy-600 to-navy-700 hover:from-navy-700 hover:to-navy-800 text-white font-medium py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl"
                style={{
                  background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
                  color: 'white',
                  fontWeight: '500',
                  padding: '1rem 1.5rem',
                  borderRadius: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                  border: 'none',
                  cursor: 'pointer',
                  width: '100%'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>🇮🇳</span>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '1.125rem', fontWeight: '600' }}>India</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Global Partnerships</div>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRegionSelect('australia')}
                className="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-medium py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl"
                style={{
                  background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                  color: 'white',
                  fontWeight: '500',
                  padding: '1rem 1.5rem',
                  borderRadius: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                  border: 'none',
                  cursor: 'pointer',
                  width: '100%'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>🇦🇺</span>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '1.125rem', fontWeight: '600' }}>Australia</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Paraplanning Services</div>
                </div>
              </motion.button>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center text-primary-300 text-xs mt-6"
              style={{
                color: '#bae6fd',
                fontSize: '0.75rem',
                textAlign: 'center',
                marginTop: '1.5rem'
              }}
            >
              Choose your region to access relevant financial planning services
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IntroScreen;
