'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { heroContainer, fadeInUp } from '@/lib/animations';
import CursorRevealImage from './CursorRevealImage';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();

  // Light parallax for background
  const backgroundY = useTransform(scrollY, [0, 800], [0, 150]);
  const backgroundOpacity = useTransform(scrollY, [0, 600], [1, 0.3]);

  return (
    <section
      className="relative min-h-screen flex items-center lg:items-start justify-center bg-[#f3f3f3] overflow-hidden"
      style={{ paddingTop: '200px' }}
    >
      {/* Background Image with Cursor Reveal + Parallax - Full hero section coverage */}
      <motion.div
        className="absolute inset-0 z-0 select-none will-change-transform flex items-start justify-center"
        style={{
          y: backgroundY,
          opacity: backgroundOpacity,
          paddingTop: '0px'
        }}
        initial={{ scale: 1.1, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Breathing + Floating animation wrapper */}
        <motion.div
          className="relative"
          style={{ marginTop: '-32px' }}
          animate={{
            scale: [1, 1.02, 1], // Breathing effect
            y: [0, -12, 0], // Floating effect
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <CursorRevealImage
            baseImage="/images/background-ayas.png?t=3"
            revealImage="/images/background-ayas-alt.png?t=3"
            alt="Andreas Margono"
            width="850px"
            height="1060px"
            className="lg:!w-[1100px] lg:!h-[1370px]"
          />
        </motion.div>
      </motion.div>

      {/* --- KONTEN TEKS (Wrapper Utama) - REPEATABLE --- */}
      <motion.div
        variants={heroContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.5 }}
        className="relative z-10 px-4 translate-y-[30%] lg:translate-y-0"
      >
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-100 max-w-7xl">

          {/* KOLOM KIRI - Simple floating animation */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left pointer-events-none select-none">

            {/* Hello - Typewriter effect */}
            <h1 className="text-8xl lg:text-[10rem] lg:leading-none font-thin mb-4 text-white lg:text-gray-800 typewriter-text">
              Hello
            </h1>

            {/* Name & Title - Floating animation together */}
            <motion.div
              animate={{
                y: [0, -8, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="flex flex-col items-center lg:items-start"
            >
              <h2 className="text-xl lg:text-2xl mb-4 text-white lg:text-gray-800">
                My Name is Andreas Margono
              </h2>

              <p className="text-xl lg:text-2xl text-white lg:text-gray-800">
                iOS Developer & Full Stack Engineer
              </p>
            </motion.div>
          </div>

          {/* KOLOM KANAN - 3D entrance REPEATABLE with subtle float */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: 15 }}
            whileInView={{
              opacity: 1,
              x: 0,
              rotateY: 0,
              y: [0, -8, 0]
            }}
            viewport={{ once: false, amount: 0.8 }}
            transition={{
              opacity: { delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
              x: { delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
              rotateY: { delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            className="text-base lg:text-lg text-white lg:text-gray-700 max-w-md text-center lg:text-left lg:translate-x-20 will-change-transform pointer-events-none select-none"
            style={{ perspective: '1000px' }}
          >
            <p className="dropcap-paragraph">
              <span className="dropcap-light">I</span>am driven by the challenge of creating
technology that genuinely improves lives.
From everyday tools that simplify tasks, to
platforms addressing critical social issues.
Each project is an opportunity to make a
meaningful difference.
            </p>
          </motion.div>

        </div>
      </motion.div>

    </section>
  );
};

export default Hero;