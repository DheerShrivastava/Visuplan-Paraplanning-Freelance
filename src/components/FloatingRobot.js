import React from 'react';
import ReactDOM from 'react-dom';
import { motion } from 'framer-motion';

const FloatingRobot = ({ calendlyUrl = 'https://calendly.com/' }) => {
  const content = (
    <div className="fixed left-6 bottom-8 z-[2147483647] select-none pointer-events-auto">
      <button
        type="button"
        onClick={() => window.open(calendlyUrl, '_blank', 'noopener,noreferrer')}
        className="group flex flex-col items-center focus:outline-none"
        aria-label="Book a call now"
      >
        <span className="mb-2 px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-semibold shadow-md group-hover:bg-primary-700 transition-colors">
          Book a call now
        </span>
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center overflow-hidden group-hover:shadow-xl"
        >
          <img
            src="/assets/robot.png"
            alt="Book a call now"
            className="w-full h-full object-contain"
            draggable="false"
          />
        </motion.div>
      </button>
    </div>
  );

  if (typeof document !== 'undefined' && document.body) {
    return ReactDOM.createPortal(content, document.body);
  }
  return content;
};

export default FloatingRobot;


