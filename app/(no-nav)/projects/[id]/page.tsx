'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { featuredProjects } from '@/data/projects';
import { HiChevronLeft, HiChevronRight, HiArrowLeft } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';

const ProjectDetailPage = () => {
  const params = useParams();
  const project = featuredProjects.find(p => p.id === params.id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [direction, setDirection] = useState(1);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f3f3f3]">
        <div className="text-center">
          <h1 className="text-4xl font-thin text-gray-800 mb-4">Project Not Found</h1>
          <Link href="/" className="text-gray-600 hover:text-gray-800">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const handlePrevImage = () => {
    setDirection(-1);
    setCurrentImageIndex((prev) =>
      prev === 0 ? (project.images?.length || 1) - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setDirection(1);
    setCurrentImageIndex((prev) =>
      prev === (project.images?.length || 1) - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    // Prevent flash by waiting a moment before showing content
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <div className="min-h-screen bg-[#f3f3f3]" />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-20">
      {/* Back Button - Fixed Top Left */}
      <Link
        href="/#projects"
        className="fixed top-8 left-8 inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors z-10 bg-[#f3f3f3] px-4 py-2 rounded-lg"
      >
        <HiArrowLeft className="text-xl" />
        <span>Back to Home</span>
      </Link>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center lg:items-start"
          >
            {/* Project Name */}
            <h1 className="text-5xl lg:text-6xl font-thin text-gray-800 text-center lg:text-left" style={{ marginTop: '120px' }}>
              {project.title}
            </h1>

            {/* Spacer */}
            <div className="h-12"></div>

            {/* Project Image */}
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Image Container - Dynamic aspect ratio */}
              <div className="relative w-full overflow-hidden bg-white shadow-lg rounded-lg">
                <AnimatePresence initial={false} custom={direction}>
                  {project.images && project.images.length > 0 ? (
                    <motion.div
                      key={currentImageIndex}
                      custom={direction}
                      initial={{ x: direction > 0 ? '100%' : '-100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: direction < 0 ? '100%' : '-100%' }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={project.images[currentImageIndex]}
                        alt={`${project.title} - Image ${currentImageIndex + 1}`}
                        width={2048}
                        height={1257}
                        className="w-full h-auto object-contain"
                        priority
                      />
                    </motion.div>
                  ) : (
                    <div className="w-full h-auto min-h-[280px] flex items-center justify-center text-gray-400">
                      <span className="text-sm">No Image Available</span>
                    </div>
                  )}
                </AnimatePresence>
                {/* Aspect ratio placeholder */}
                {project.images && project.images.length > 0 && (
                  <div className="invisible">
                    <Image
                      src={project.images[currentImageIndex]}
                      alt="placeholder"
                      width={2048}
                      height={1257}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Spacer */}
              {project.images && project.images.length > 1 && <div className="h-3"></div>}

              {/* Navigation Buttons - Only show if more than 1 image */}
              {project.images && project.images.length > 1 && (
                <div className="flex justify-end gap-3">
                  <button
                    onClick={handlePrevImage}
                    className="group inline-flex items-center gap-1 px-4 py-2 transition-all duration-300"
                    aria-label="Previous image"
                  >
                    <HiChevronLeft className="text-xl text-gray-800 group-hover:text-gray-600 transition-colors duration-300" />
                    <span className="text-sm font-medium text-gray-800 group-hover:text-gray-600 transition-colors duration-300">Back</span>
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="group inline-flex items-center gap-1 px-4 py-2 transition-all duration-300"
                    aria-label="Next image"
                  >
                    <span className="text-sm font-medium text-gray-800 group-hover:text-gray-600 transition-colors duration-300">Next</span>
                    <HiChevronRight className="text-xl text-gray-800 group-hover:text-gray-600 transition-colors duration-300" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column - Top Aligned */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Type of Work, Role & Project Type - 3 Columns */}
            <div className="grid grid-cols-3 gap-8 mb-24">
              {/* Type of Work */}
              <div>
                <h3 className="text-xl font-normal text-gray-800 opacity-60 mb-3">TYPE OF WORK</h3>
                {/* Spacer */}
                <div className="h-4"></div>
                {/* Tech Stack List */}
                <ul className="space-y-3 mb-8">
                  {project.techStack && project.techStack.map((tech, idx) => (
                    <li key={idx} className="text-gray-700 text-base">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Role */}
              <div>
                <h3 className="text-xl font-normal text-gray-800 opacity-60 mb-3">ROLE</h3>
                {/* Spacer */}
                <div className="h-4"></div>
                <p className="text-gray-700 text-base">{project.role}</p>
              </div>

              {/* Project Type */}
              <div>
                <h3 className="text-xl font-normal text-gray-800 opacity-60 mb-3">PROJECT TYPE</h3>
                {/* Spacer */}
                <div className="h-4"></div>
                <p className="text-gray-700 text-base">
                  {project.category === 'ios' ? 'iOS Mobile Application' :
                   project.category === 'web' ? 'Web Application' :
                   project.category === 'competition' ? 'Competition Entry' :
                   'Application'}
                </p>
              </div>
            </div>

            {/* Spacer before Project Overview */}
            <div className="h-8"></div>

            {/* Project Overview */}
            <div>
              <h3 className="text-2xl font-normal text-gray-800 opacity-60 mb-3">Project Overview</h3>
              {/* Spacer */}
              <div className="h-4"></div>
              <p className="text-lg text-gray-700 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Spacer before buttons */}
            <div className="h-16"></div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Try the App Button */}
              {(project.links?.demo || project.links?.appStore) && (
                <motion.a
                  href={project.links.demo || project.links.appStore || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center justify-center gap-2 px-10 py-4 border-2 border-gray-800 bg-[#f3f3f3] text-gray-800 rounded-lg overflow-hidden text-base min-w-[200px] cursor-pointer group"
                  whileHover="hover"
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Fill animation background */}
                  <motion.div
                    className="absolute inset-0 bg-gray-800"
                    variants={{
                      hover: { x: 0 }
                    }}
                    initial={{ x: '-100%' }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  />
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Try the App →</span>
                </motion.a>
              )}

              {/* See Github Button */}
              {project.links?.github && (
                <motion.a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center justify-center gap-2 px-10 py-4 border-2 border-gray-800 bg-[#f3f3f3] text-gray-800 rounded-lg overflow-hidden text-base min-w-[200px] cursor-pointer group"
                  whileHover="hover"
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Fill animation background */}
                  <motion.div
                    className="absolute inset-0 bg-gray-800"
                    variants={{
                      hover: { x: 0 }
                    }}
                    initial={{ x: '-100%' }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  />
                  <FaGithub className="relative z-10 text-lg transition-colors duration-300 group-hover:text-white" />
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Github →</span>
                </motion.a>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
