'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { navLinks } from '@/data/socialLinks';
import { siteConfig } from '@/data/siteConfig';
import { cn } from '@/lib/utils';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Detect active section
      const sections = ['home', 'about', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // Account for navbar height
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-[#f3f3f3] shadow-md'
          : 'bg-transparent'
      )}
    >
      <div style={{ width: '100%', paddingLeft: '80px', paddingRight: '80px' }}>
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Left side: Logo + Navigation */}
          <div className="flex items-center gap-12">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/projects/logo-black.png"
                alt={siteConfig.name}
                width={180}
                height={60}
                className="h-10 lg:h-14 w-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation - Next to Logo */}
            <div className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('home')}
              className={cn(
                'text-base font-medium transition-colors relative',
                activeSection === 'home'
                  ? 'text-[#222222] font-semibold'
                  : 'text-[#7b7b7b] hover:text-[#222222]'
              )}
            >
              Home
              {activeSection === 'home' && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#222222]"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={cn(
                'text-base font-medium transition-colors relative',
                activeSection === 'about'
                  ? 'text-[#222222] font-semibold'
                  : 'text-[#7b7b7b] hover:text-[#222222]'
              )}
            >
              About
              {activeSection === 'about' && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#222222]"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className={cn(
                'text-base font-medium transition-colors relative',
                activeSection === 'projects'
                  ? 'text-[#222222] font-semibold'
                  : 'text-[#7b7b7b] hover:text-[#222222]'
              )}
            >
              Projects
              {activeSection === 'projects' && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#222222]"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          </div>
          </div>

          {/* Contact Me - Right */}
          <div className="hidden lg:flex">
            <button
              onClick={() => scrollToSection('contact')}
              className="group flex items-center gap-2 text-base font-medium text-[#222222] hover:text-[#7b7b7b] transition-colors"
            >
              <span className="border-b-2 border-[#222222] group-hover:border-[#7b7b7b] transition-colors">
                Contact Me
              </span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="transform group-hover:translate-x-1 transition-transform"
              >
                <path
                  d="M4.167 10h11.666m0 0L10 4.167M15.833 10 10 15.833"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-[#222222] hover:bg-[#f8f8f8] rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/30 lg:hidden"
              style={{ top: '64px' }}
              onClick={() => setIsOpen(false)}
            />

            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: 'tween', duration: 0.2 }}
              className="absolute left-0 right-0 top-16 bg-[#f3f3f3] shadow-lg lg:hidden border-t border-gray-200"
            >
              <div className="flex flex-col py-4 gap-2">
                <button
                  onClick={() => {
                    scrollToSection('home');
                    setIsOpen(false);
                  }}
                  className="relative text-center py-4"
                >
                  <span className={cn(
                    'text-lg font-medium transition-colors',
                    activeSection === 'home'
                      ? 'text-[#222222]'
                      : 'text-[#7b7b7b] hover:text-[#222222]'
                  )}>
                    Home
                  </span>
                  {activeSection === 'home' && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[#222222]" />
                  )}
                </button>
                <button
                  onClick={() => {
                    scrollToSection('about');
                    setIsOpen(false);
                  }}
                  className="relative text-center py-4"
                >
                  <span className={cn(
                    'text-lg font-medium transition-colors',
                    activeSection === 'about'
                      ? 'text-[#222222]'
                      : 'text-[#7b7b7b] hover:text-[#222222]'
                  )}>
                    About
                  </span>
                  {activeSection === 'about' && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[#222222]" />
                  )}
                </button>
                <button
                  onClick={() => {
                    scrollToSection('projects');
                    setIsOpen(false);
                  }}
                  className="relative text-center py-4"
                >
                  <span className={cn(
                    'text-lg font-medium transition-colors',
                    activeSection === 'projects'
                      ? 'text-[#222222]'
                      : 'text-[#7b7b7b] hover:text-[#222222]'
                  )}>
                    Projects
                  </span>
                  {activeSection === 'projects' && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[#222222]" />
                  )}
                </button>
                <button
                  onClick={() => {
                    scrollToSection('contact');
                    setIsOpen(false);
                  }}
                  className="relative text-center py-4"
                >
                  <span className={cn(
                    'text-lg font-medium transition-colors',
                    activeSection === 'contact'
                      ? 'text-[#222222]'
                      : 'text-[#7b7b7b] hover:text-[#222222]'
                  )}>
                    Contact Me
                  </span>
                  {activeSection === 'contact' && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[#222222]" />
                  )}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
