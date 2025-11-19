import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'published' | 'development' | 'competing' | 'completed';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', className }) => {
  const variants = {
    default: 'bg-[#f8f8f8] text-[#222222]',
    published: 'bg-[#10b981] text-white',
    development: 'bg-[#f59e0b] text-white',
    competing: 'bg-[#3b82f6] text-white',
    completed: 'bg-[#7b7b7b] text-white'
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
