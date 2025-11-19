'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '@/data/skills';
import Card from '@/components/ui/Card';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const FeaturedStats: React.FC = () => {
  return (
    <section id="featured-stats" className="min-h-screen flex items-center justify-center bg-[#f3f3f3] py-20">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{
                delay: index * 0.1,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <Card hover={false} padding="lg" className="text-center h-full">
                <motion.div
                  className="text-4xl mb-4"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: false }}
                  transition={{
                    delay: index * 0.1 + 0.2,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                >
                  {stat.icon}
                </motion.div>
                <h3 className="text-2xl lg:text-3xl font-bold text-[#222222] mb-2">
                  {stat.value}
                </h3>
                <p className="text-base text-[#7b7b7b]">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedStats;
