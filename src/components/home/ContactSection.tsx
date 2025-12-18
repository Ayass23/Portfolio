'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';

const ContactSection: React.FC = () => {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: false, amount: 0.5 });
  const [displayText, setDisplayText] = useState('');
  const fullText = "LET'S CONNECT";

  useEffect(() => {
    if (isInView) {
      setDisplayText('');
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex <= fullText.length) {
          setDisplayText(fullText.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(interval);
        }
      }, 150);
      return () => clearInterval(interval);
    } else {
      setDisplayText('');
    }
  }, [isInView]);

  return (
    <section id="contact" className="bg-[#f3f3f3] lg:min-h-screen lg:flex lg:flex-col lg:justify-center lg:py-20" style={{ paddingTop: '80px', paddingBottom: '150px' }}>
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title "LET'S CONNECT" - Typewriter Effect */}
        <h2
          ref={titleRef}
          className="text-[4rem] lg:text-[6rem] font-thin text-gray-800 tracking-tight leading-none text-center min-h-[4rem] lg:min-h-[6rem]"
        >
          {displayText}
          {isInView && displayText.length < fullText.length && (
            <span className="inline-block w-1 lg:w-2 h-[3.5rem] lg:h-[5rem] bg-gray-800 ml-2 animate-pulse"></span>
          )}
        </h2>

        {/* Spacer */}
        <div className="h-16"></div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left Column - Logo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center justify-center"
          >
            <div className="relative w-full max-w-md aspect-square">
              <Image
                src="/images/projects/logo-black.png"
                alt="Andreas Margono Logo"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>

          {/* Right Column - Contact Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col justify-center gap-6"
          >
            {/* Email Button */}
            <motion.a
              href="mailto:andreasmargono.23@gmail.com"
              className="relative inline-flex items-center justify-center gap-3 px-8 border-2 border-gray-800 bg-[#f3f3f3] text-gray-800 overflow-hidden text-base rounded-full cursor-pointer group min-w-[350px] h-[70px]"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-gray-800"
                variants={{ hover: { x: 0 } }}
                initial={{ x: '-100%' }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              />
              <HiMail className="relative z-10 text-2xl transition-colors duration-300 group-hover:text-white" />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">andreasmargono.23@gmail.com</span>
            </motion.a>

            {/* LinkedIn Button */}
            <motion.a
              href="https://linkedin.com/in/andreas-margono"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center gap-3 px-8 border-2 border-gray-800 bg-[#f3f3f3] text-gray-800 overflow-hidden text-base rounded-full cursor-pointer group min-w-[350px] h-[70px]"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-gray-800"
                variants={{ hover: { x: 0 } }}
                initial={{ x: '-100%' }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              />
              <FaLinkedinIn className="relative z-10 text-2xl transition-colors duration-300 group-hover:text-white" />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Andreas Margono</span>
            </motion.a>

            {/* GitHub Button */}
            <motion.a
              href="https://github.com/Ayass23"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center gap-3 px-8 border-2 border-gray-800 bg-[#f3f3f3] text-gray-800 overflow-hidden text-base rounded-full cursor-pointer group min-w-[350px] h-[70px]"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-gray-800"
                variants={{ hover: { x: 0 } }}
                initial={{ x: '-100%' }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              />
              <FaGithub className="relative z-10 text-2xl transition-colors duration-300 group-hover:text-white" />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Andreas Margono</span>
            </motion.a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
