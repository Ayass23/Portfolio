'use client';

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface CursorRevealImageProps {
  baseImage: string;
  revealImage: string;
  alt: string;
  width: number | string;
  height: number | string;
  className?: string;
}

const CursorRevealImage: React.FC<CursorRevealImageProps> = ({
  baseImage,
  revealImage,
  alt,
  width,
  height,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const svgMaskRef = useRef<SVGCircleElement>(null);
  const cursorRef = useRef({ x: 50, y: 50 });
  const maskIdRef = useRef<string>('');
  const [isMounted, setIsMounted] = useState(false);

  // Generate maskId only on client side to avoid hydration mismatch
  useEffect(() => {
    maskIdRef.current = `blob-mask-${Math.random().toString(36).substr(2, 9)}`;
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    const container = containerRef.current;
    const reveal = revealRef.current;

    if (!container || !reveal) return;

    let lastX = 50;
    let lastY = 50;
    let currentRadius = 0;
    let animationId: number;

    // Organic blob morphing animation - optimized for performance
    const animateBlob = () => {
      const time = Date.now() / 1000;

      // Simplified morphing with 2 sine waves instead of 4
      const baseRadius = 15;
      const radius1 = baseRadius + Math.sin(time * 1.5) * 1.5;
      const radius2 = baseRadius + Math.cos(time * 2.0) * 1.2;

      // Apply organic morphing to current radius
      const avgRadius = (radius1 + radius2) / 2;
      if (currentRadius > 0) {
        gsap.set(reveal, {
          clipPath: `circle(${avgRadius}% at ${lastX}% ${lastY}%)`,
          force3D: true
        });
      }

      animationId = requestAnimationFrame(animateBlob);
    };

    // Start continuous blob morphing
    animateBlob();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      // Calculate velocity for trailing effect
      const velocityX = x - lastX;
      const velocityY = y - lastY;
      const speed = Math.sqrt(velocityX * velocityX + velocityY * velocityY);

      lastX = x;
      lastY = y;
      cursorRef.current = { x, y };

      // Scale blob based on speed (stretches when moving fast)
      const baseRadius = 15; // 15% = nice balanced size
      const scale = 1 + Math.min(speed * 0.02, 0.5);
      currentRadius = baseRadius * scale;

      // Smooth cursor follow with organic trailing - optimized
      gsap.to(reveal, {
        clipPath: `circle(${currentRadius}% at ${x}% ${y}%)`,
        duration: 0.3 + (speed * 0.008),
        ease: 'power2.out',
        overwrite: 'auto',
        force3D: true
      });
    };

    const handleMouseEnter = () => {
      currentRadius = 15;
      gsap.to(reveal, {
        clipPath: `circle(15% at 50% 50%)`,
        duration: 0.6,
        ease: 'back.out(1.4)'
      });
    };

    const handleMouseLeave = () => {
      currentRadius = 0;
      gsap.to(reveal, {
        clipPath: 'circle(0% at 50% 50%)',
        duration: 0.5,
        ease: 'power2.inOut'
      });
    };

    // Container-based events - simpler and cleaner
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [isMounted]);

  // Don't render SVG mask until mounted (avoid hydration mismatch)
  if (!isMounted) {
    return (
      <div
        className={`relative flex items-center justify-center ${className}`}
        style={{ width, height }}
      >
        <img
          src={baseImage}
          alt={alt}
          style={{ width, height }}
          className="pointer-events-none select-none object-contain"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center ${className}`}
      style={{ width, height }}
    >
      {/* Base Image (Bottom layer - always visible) */}
      <img
        src={baseImage}
        alt={alt}
        style={{ width, height }}
        className="pointer-events-none select-none object-contain"
      />

      {/* Reveal Image (Top layer - clipped with circle) */}
      <div
        ref={revealRef}
        className="absolute inset-0 pointer-events-none select-none flex items-center justify-center"
        style={{
          clipPath: 'circle(0% at 50% 50%)',
          willChange: 'clip-path'
        }}
      >
        <img
          src={revealImage}
          alt={`${alt} - Reveal`}
          style={{ width, height }}
          className="object-contain"
        />
      </div>
    </div>
  );
};

export default CursorRevealImage;
