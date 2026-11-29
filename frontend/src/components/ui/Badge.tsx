import React from 'react';
import { cn } from '../../lib/utils';
import type { ResourceType } from '../../types';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'outline' | 'subtle';
  type?: ResourceType;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant: _variant = 'default',
  type: _type,
  size = 'md',
  children,
  ...props
}) => {
  const baseStyle =
    'bg-[#1C1C1B] text-[#C3C0B6] border border-[#3E3E38] rounded font-medium';

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5 leading-tight',
    md: 'text-xs px-2.5 py-1 leading-tight',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-sans transition-colors',
        baseStyle,
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
