'use client';

import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

const QuickAbout: React.FC = () => {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: false, amount: 0.5 });
  const [displayText, setDisplayText] = useState('');
  const fullText = 'ABOUT ME';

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
    <section className="min-h-screen flex items-center justify-center bg-[#f3f3f3] py-16 lg:py-32 overflow-hidden">
      <motion.div
        className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2, margin: "-100px" }}
        variants={{
          hidden: { opacity: 0, y: 100, scale: 0.95 },
          visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
          }
        }}
      >

        {/* Judul Besar "ABOUT ME" - Typewriter Effect */}
        <h2
          ref={titleRef}
          className="text-[4rem] lg:text-[6rem] font-thin text-gray-800 mb-12 tracking-tight leading-none text-center min-h-[4rem] lg:min-h-[6rem]"
        >
          {displayText}
          {isInView && displayText.length < fullText.length && (
            <span className="inline-block w-1 lg:w-2 h-[3.5rem] lg:h-[5rem] bg-gray-800 ml-2 animate-pulse"></span>
          )}
        </h2>

        {/* Container */}
        <div className="relative">
          {/* Spacer */}
          <div className="h-8 lg:h-12"></div>

          {/* Container Foto + Text dengan Garis Vertikal */}
          <div className="flex flex-col lg:flex-row lg:gap-16">

            {/* Kolom Kiri - Foto */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-full lg:flex-1 px-12 lg:px-24 pt-20 lg:pt-28 pb-16 lg:pb-24 flex items-center justify-center"
            >
              <motion.div
                animate={{
                  y: [0, -15, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative w-full max-w-md aspect-square"
              >
                <Image
                  src="/images/background-ayas-alt.png"
                  alt="Andreas Margono"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </motion.div>

            {/* Kolom Kanan - Text */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="w-full lg:flex-1 px-12 lg:px-16 pt-20 lg:pt-28 pb-16 lg:pb-24 flex items-center justify-center lg:justify-start"
            >
              <motion.div
                animate={{
                  y: [0, -10, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: [0.45, 0.05, 0.55, 0.95]
                }}
                className="text-lg lg:text-xl text-gray-700 leading-relaxed max-w-xl text-center lg:text-left"
              >
                <p className="dropcap-paragraph" style={{ marginBottom: '3rem' }}>
                  <span className="dropcap">I</span>am Andreas, an iOS developer who codes with purpose. I build apps that improve people&apos;s lives. From AI-powered music recommendations to health education platforms for underserved communities. I focus on technology with real impact.
                </p>
                <p>
                  Currently at Apple Developer Academy Bali, working with developers
                  from 15 countries. Published apps on the App Store, competing in
                  UNICEF&apos;s global competition. Passionate about iOS with SwiftUI. Comfortable with Flutter, React,
                  Next.js, Firebase—always excited to learn new technologies.
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* Spacer untuk jarak */}
          <div className="h-8 lg:h-8"></div>
        </div>

      </motion.div>
    </section>
  );
};

export default QuickAbout;
