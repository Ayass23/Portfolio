import React from 'react';
import { cn } from '@/lib/utils';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  options: { value: string; label: string }[];
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, fullWidth = false, options, className, id, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className={cn('flex flex-col gap-2', fullWidth && 'w-full')}>
        {label && (
          <label
            htmlFor={selectId}
            className="text-sm font-medium text-[#222222]"
          >
            {label} {props.required && <span className="text-[#ef4444]">*</span>}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={cn(
            'px-4 py-3 border border-[#7b7b7b] rounded-lg bg-white',
            'text-[#222222] text-base',
            'focus:outline-none focus:border-[#222222] focus:ring-1 focus:ring-[#222222]',
            'transition-all duration-200',
            'cursor-pointer',
            error && 'border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]',
            className
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <span className="text-sm text-[#ef4444]">{error}</span>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
