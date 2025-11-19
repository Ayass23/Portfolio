'use client';

import React, { useState, useEffect } from 'react';
import { HiArrowUp } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 lg:bottom-8 lg:right-8 z-40 w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center bg-[#222222] text-white rounded-full shadow-lg hover:bg-black hover:shadow-xl transition-all hover:scale-110"
          aria-label="Scroll to top"
        >
          <HiArrowUp className="w-6 h-6 lg:w-7 lg:h-7" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
