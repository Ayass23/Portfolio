import { Variants } from 'framer-motion';

/**
 * Fade in animation from bottom
 */
export const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};

/**
 * Fade in animation
 */
export const fadeIn: Variants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};

/**
 * Stagger children animation
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

/**
 * Scale animation for hover effects
 */
export const scaleOnHover: Variants = {
  rest: {
    scale: 1
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.3,
      ease: 'easeInOut'
    }
  }
};

/**
 * Slide in from left
 */
export const slideInLeft: Variants = {
  hidden: {
    x: -50,
    opacity: 0
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};

/**
 * Slide in from right
 */
export const slideInRight: Variants = {
  hidden: {
    x: 50,
    opacity: 0
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};

/**
 * Hero text animation with sequential reveal
 */
export const heroContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

/**
 * Navbar animation on scroll
 */
export const navbarAnimation: Variants = {
  hidden: {
    y: -100,
    opacity: 0
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: 'easeOut'
    }
  }
};

/**
 * Timeline entry animation
 */
export const timelineEntry: Variants = {
  hidden: {
    opacity: 0,
    x: -30
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};

/**
 * Text reveal animation - characters appear one by one
 */
export const textReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
    rotateX: -90
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: [0.6, 0.05, 0.01, 0.9]
    }
  }
};

/**
 * Dramatic entrance with scale and rotation
 */
export const dramaticEntrance: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    y: 100,
    rotateX: 45
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 1.2,
      ease: [0.6, 0.05, 0.01, 0.9],
      opacity: { duration: 0.8 },
      scale: { duration: 1 }
    }
  }
};

/**
 * Gradient shimmer text animation
 */
export const shimmerText: Variants = {
  hidden: {
    backgroundPosition: '200% center'
  },
  visible: {
    backgroundPosition: '-200% center',
    transition: {
      duration: 3,
      ease: 'linear',
      repeat: Infinity
    }
  }
};

/**
 * Letter by letter reveal with stagger
 */
export const letterReveal = {
  hidden: {
    opacity: 0,
    y: 50,
    rotateX: -90
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
      ease: [0.6, 0.05, 0.01, 0.9]
    }
  })
};

/**
 * Smooth scale and fade for background images
 */
export const backgroundScale: Variants = {
  hidden: {
    scale: 1.2,
    opacity: 0
  },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 1.5,
      ease: [0.6, 0.05, 0.01, 0.9]
    }
  }
};

/**
 * Blob morphing effect
 */
export const blobMorph: Variants = {
  initial: {
    borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%'
  },
  animate: {
    borderRadius: [
      '60% 40% 30% 70% / 60% 30% 70% 40%',
      '30% 60% 70% 40% / 50% 60% 30% 60%',
      '60% 40% 30% 70% / 60% 30% 70% 40%'
    ],
    transition: {
      duration: 8,
      ease: 'easeInOut',
      repeat: Infinity
    }
  }
};

/**
 * Magnetic hover effect
 */
export const magneticHover = {
  rest: {
    x: 0,
    y: 0,
    scale: 1
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.3,
      ease: 'easeOut'
    }
  }
};
