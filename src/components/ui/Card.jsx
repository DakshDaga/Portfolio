import React from 'react';
import { cn } from '@/utils';

export const Card = React.forwardRef(
  (
  { className, hover = false, glow = false, glass = false, padding = 'md', children, ...props },
  ref) =>
  {
    return (
      <div
        ref={ref}
        className={cn(
          'relative rounded-card border overflow-hidden',
          'bg-[var(--card)] border-[var(--border)]',
          hover && [
          'transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
          'hover:-translate-y-1 hover:border-[var(--border-strong)]',
          'hover:shadow-[var(--shadow-hover)]'],

          glow && 'hover:shadow-[var(--shadow-glow)]',
          glass && 'glass',
          padding === 'none' && 'p-0',
          padding === 'sm' && 'p-4',
          padding === 'md' && 'p-6',
          padding === 'lg' && 'p-8',
          className
        )}
        {...props}>
        
        {children}
      </div>);

  }
);

Card.displayName = 'Card';

// Card sub-components
export const CardHeader = ({
  className,
  children,
  ...props
}) =>
<div className={cn('mb-4', className)} {...props}>
    {children}
  </div>;


export const CardTitle = ({
  className,
  children,
  ...props
}) =>
<h3
  className={cn('text-card-title font-semibold text-[var(--text-primary)] leading-snug', className)}
  {...props}>
  
    {children}
  </h3>;


export const CardDescription = ({
  className,
  children,
  ...props
}) =>
<p
  className={cn('text-sm text-[var(--text-muted)] leading-relaxed mt-1', className)}
  {...props}>
  
    {children}
  </p>;


export const CardContent = ({
  className,
  children,
  ...props
}) =>
<div className={cn('', className)} {...props}>
    {children}
  </div>;


export const CardFooter = ({
  className,
  children,
  ...props
}) =>
<div className={cn('mt-4 flex items-center gap-3', className)} {...props}>
    {children}
  </div>;