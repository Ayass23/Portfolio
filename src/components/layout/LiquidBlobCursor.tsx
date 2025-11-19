'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const LiquidBlobCursor: React.FC = () => {
  const blobRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const cursorIdRef = useRef<string>('');
  const [isMounted, setIsMounted] = useState(false);

  // Generate cursorId only on client side
  useEffect(() => {
    cursorIdRef.current = `liquid-cursor-${Math.random().toString(36).substr(2, 9)}`;
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    const blob = blobRef.current;
    const container = containerRef.current;

    if (!blob || !container) return;

    let mouseX = 0;
    let mouseY = 0;
    let lastX = 0;
    let lastY = 0;
    let animationId: number;

    // Function to create wobbly liquid blob path
    const createBlobPath = (
      centerX: number,
      centerY: number,
      baseRadius: number,
      wobbleFactors: number[]
    ) => {
      const points = 8; // 8 points for smooth blob
      let path = '';

      for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2;
        const wobble = wobbleFactors[i % wobbleFactors.length];
        const radius = baseRadius + wobble;

        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        if (i === 0) {
          path += `M ${x} ${y}`;
        } else {
          // Use quadratic curves for smooth, liquid-like edges
          const prevAngle = ((i - 1) / points) * Math.PI * 2;
          const prevWobble = wobbleFactors[(i - 1) % wobbleFactors.length];
          const prevRadius = baseRadius + prevWobble;

          const cpAngle = (prevAngle + angle) / 2;
          const cpRadius = (radius + prevRadius) / 2 + Math.sin(angle * 3) * 3;
          const cpX = centerX + Math.cos(cpAngle) * cpRadius;
          const cpY = centerY + Math.sin(cpAngle) * cpRadius;

          path += ` Q ${cpX} ${cpY} ${x} ${y}`;
        }
      }
      path += ' Z';
      return path;
    };

    // Organic blob morphing animation with wobbly liquid effect
    const animateBlob = () => {
      const time = Date.now() / 1000;

      // Create multiple wobble factors for liquid effect
      const wobbleFactors = [
        Math.sin(time * 2.1) * 6,
        Math.cos(time * 1.8) * 5,
        Math.sin(time * 2.5) * 7,
        Math.cos(time * 2.2) * 4,
        Math.sin(time * 1.9) * 6,
        Math.cos(time * 2.3) * 5,
        Math.sin(time * 2.0) * 7,
        Math.cos(time * 1.7) * 6,
      ];

      const blobPath = createBlobPath(40, 40, 18, wobbleFactors);
      blob.setAttribute('d', blobPath);

      animationId = requestAnimationFrame(animateBlob);
    };

    // Start continuous blob morphing
    animateBlob();

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      // Make cursor visible on first mouse move
      if (!isVisible) {
        setIsVisible(true);
      }

      mouseX = e.clientX;
      mouseY = e.clientY;

      // Calculate velocity for dynamic morphing
      const velocityX = mouseX - lastX;
      const velocityY = mouseY - lastY;
      const speed = Math.sqrt(velocityX * velocityX + velocityY * velocityY);

      lastX = mouseX;
      lastY = mouseY;

      // Smooth cursor follow with organic trailing
      gsap.to(container, {
        x: mouseX,
        y: mouseY,
        duration: 0.6 + (speed * 0.005), // Slower when fast = trailing
        ease: 'power3.out',
      });

      // Scale blob based on speed - stretch the liquid!
      const scale = 1 + Math.min(speed * 0.02, 0.6);
      gsap.to(blob, {
        scale: scale,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    // Mouse enter/leave handlers
    const handleMouseEnter = () => {
      setIsVisible(true);
      gsap.to(blob, {
        scale: 1,
        duration: 0.4,
        ease: 'back.out(1.4)',
      });
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    // Link hover handlers - blob gets bigger and more wobbly
    const handleLinkHover = () => {
      gsap.to(blob, {
        scale: 1.6,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const handleLinkLeave = () => {
      gsap.to(blob, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Add hover effect to all interactive elements
    const interactiveElements = document.querySelectorAll('a, button, [role="button"]');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleLinkHover);
      el.addEventListener('mouseleave', handleLinkLeave);
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleLinkHover);
        el.removeEventListener('mouseleave', handleLinkLeave);
      });
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [isMounted]);

  // Don't render until mounted to avoid hydration mismatch
  if (!isMounted) {
    return null;
  }

  const cursorId = cursorIdRef.current;

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      style={{
        transform: 'translate(-50%, -50%)',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.3s ease',
      }}
    >
      {/* SVG Liquid Blob with Metallic Effect */}
      <svg width="80" height="80" style={{ overflow: 'visible' }}>
        <defs>
          {/* Metallic gradient */}
          <radialGradient id={`${cursorId}-metallic`}>
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="20%" stopColor="#a8dadc" />
            <stop offset="50%" stopColor="#457b9d" />
            <stop offset="80%" stopColor="#1d3557" />
            <stop offset="100%" stopColor="#000814" />
          </radialGradient>

          {/* Enhanced gooey/liquid effect for wobbly appearance */}
          <filter id={`${cursorId}-goo`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>

        {/* Wobbly liquid blob path */}
        <path
          ref={blobRef}
          d="M 40 20 Q 50 25 55 35 Q 60 45 55 55 Q 50 60 40 60 Q 30 60 25 55 Q 20 45 25 35 Q 30 25 40 20 Z"
          fill={`url(#${cursorId}-metallic)`}
          filter={`url(#${cursorId}-goo)`}
          stroke="#1d3557"
          strokeWidth="1"
          opacity="0.95"
          style={{ transformOrigin: '40px 40px' }}
        />
      </svg>
    </div>
  );
};

export default LiquidBlobCursor;
