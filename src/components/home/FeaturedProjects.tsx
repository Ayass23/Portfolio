'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { featuredProjects } from '@/data/projects';
import type { Project } from '@/types/project';

const FeaturedProjects: React.FC = () => {
  const router = useRouter();
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: false, amount: 0.5 });
  const [displayText, setDisplayText] = useState('');
  const fullText = 'PROJECTS';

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

  const handleProjectClick = (projectId: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    router.push(`/projects/${projectId}`, { scroll: false });
  };

  return (
    <section id="projects" className="min-h-screen flex flex-col justify-center bg-[#f3f3f3] py-20">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Judul "PROJECTS" - Typewriter Effect */}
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
        <div className="h-16 lg:h-20"></div>

        {/* Carousel Container - Swipeable */}
        <div
          className="overflow-x-auto overflow-y-hidden scrollbar-hide cursor-grab active:cursor-grabbing"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
            {/* Project Cards */}
            <div className="flex gap-8 px-4 sm:px-6 lg:px-8">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex-shrink-0 w-[320px] lg:w-[400px]"
              >
                {/* Project Card */}
                <div className="group relative">
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-lg">
                    {project.thumbnail ? (
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 320px, 400px"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-200">
                        <span className="text-sm">No Image</span>
                      </div>
                    )}

                    {/* See Detail Hover Overlay */}
                    <motion.div
                      onClick={handleProjectClick(project.id)}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 cursor-pointer"
                      whileHover={{ scale: 1.02 }}
                    >
                      <span className="text-white text-lg font-medium">See Detail →</span>
                    </motion.div>
                  </div>

                  {/* Project Info */}
                  <div className="text-left" style={{ marginTop: '24px', paddingLeft: '8px' }}>
                    <h3 className="text-xl font-normal text-gray-800 mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {project.category === 'ios' ? 'iOS Mobile Application' :
                       project.category === 'web' ? 'Web Application' :
                       project.category === 'competition' ? 'Competition Entry' :
                       'Application'}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturedProjects;
