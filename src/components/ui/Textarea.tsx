import React from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, fullWidth = false, className, id, ...props }, ref) => {
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className={cn('flex flex-col gap-2', fullWidth && 'w-full')}>
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-[#222222]"
          >
            {label} {props.required && <span className="text-[#ef4444]">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            'px-4 py-3 border border-[#7b7b7b] rounded-lg bg-white',
            'text-[#222222] text-base',
            'focus:outline-none focus:border-[#222222] focus:ring-1 focus:ring-[#222222]',
            'transition-all duration-200',
            'placeholder:text-[#7b7b7b]/50',
            'resize-vertical min-h-[150px]',
            error && 'border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]',
            className
          )}
          {...props}
        />
        {error && (
          <span className="text-sm text-[#ef4444]">{error}</span>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;
